import { NextResponse } from "next/server";
import { auth } from "@/auth/auth";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const session = await auth();

    // Check authentication and admin role
    if (!session?.user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    if (session.user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Admin access required" },
        { status: 403 }
      );
    }

    // Fetch statistics from database
    const [
      totalBookings,
      totalCustomers,
      totalServices,
      pendingBookings,
      confirmedBookings,
      cancelledBookings,
      completedBookings,
      todayBookings,
      totalRevenue,
    ] = await Promise.all([
      prisma.booking.count(),
      prisma.user.count({ where: { role: "CUSTOMER" } }),
      prisma.service.count({ where: { isActive: true } }),
      prisma.booking.count({ where: { status: "Pending Payment" } }),
      prisma.booking.count({ where: { status: "Confirmed" } }),
      prisma.booking.count({ where: { status: "Cancelled" } }),
      prisma.booking.count({ where: { status: "Completed" } }),
      prisma.booking.count({
        where: {
          appointmentDate: {
            gte: new Date(new Date().setHours(0, 0, 0, 0)),
            lt: new Date(new Date().setHours(23, 59, 59, 999)),
          },
        },
      }),
      prisma.payment.aggregate({
        where: { paymentStatus: "Paid" },
        _sum: { amount: true },
      }),
    ]);

    // Recent bookings (last 10)
    const recentBookings = await prisma.booking.findMany({
      take: 10,
      orderBy: { createdAt: "desc" },
      include: {
        service: { select: { name: true } },
        user: { select: { name: true, email: true } },
      },
    });

    // Upcoming bookings (next 7 days)
    const upcomingBookings = await prisma.booking.findMany({
      take: 10,
      where: {
        appointmentDate: {
          gte: new Date(),
          lte: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        },
        status: { in: ["Confirmed", "Pending Payment"] },
      },
      orderBy: { appointmentDate: "asc" },
      include: {
        service: { select: { name: true } },
        user: { select: { name: true, email: true } },
      },
    });

    return NextResponse.json({
      success: true,
      stats: {
        totalBookings,
        totalCustomers,
        totalServices,
        pendingBookings,
        confirmedBookings,
        cancelledBookings,
        completedBookings,
        todayBookings,
        totalRevenue: totalRevenue._sum.amount || 0,
      },
      recentBookings,
      upcomingBookings,
    });
  } catch (error) {
    console.error("Error fetching dashboard stats:", error);
    return NextResponse.json(
      { error: "Failed to fetch dashboard statistics" },
      { status: 500 }
    );
  }
}