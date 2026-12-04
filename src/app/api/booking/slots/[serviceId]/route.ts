import { NextResponse, NextRequest } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ serviceId: string }> }
) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get("date");
  const params = await context.params;

  if (!date) {
    return NextResponse.json(
      { error: "Date parameter is required" },
      { status: 400 }
    );
  }

  try {
    const targetDate = new Date(date);

    // Find available slots for the given date and service
    // We check for slots that are not booked
    const bookedSlots = await prisma.bookingSlot.findMany({
      where: {
        serviceId: params.serviceId,
        date: targetDate,
        isBooked: true,
      },
    });

    // Generate all possible slots (every 30 minutes during business hours)
    const allSlots = [];
    const businessHoursStart = 9; // 9:00 AM
    const businessHoursEnd = 20; // 8:00 PM

    for (let hour = businessHoursStart; hour < businessHoursEnd; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const slotTime = `${hour.toString().padStart(2, "0")}:${minute
          .toString()
          .padStart(2, "0")}`;
        const isBooked = bookedSlots.some(
          (bs) => bs.startTime === slotTime
        );
        allSlots.push({
          time: slotTime,
          available: !isBooked,
        });
      }
    }

    return NextResponse.json({ slots: allSlots });
  } catch (error) {
    console.error("Error fetching slots:", error);
    return NextResponse.json(
      { error: "Failed to fetch available slots" },
      { status: 500 }
    );
  }
}