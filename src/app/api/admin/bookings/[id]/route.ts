import { NextResponse, NextRequest } from "next/server";
import { auth } from "@/auth/auth";
import prisma from "@/lib/prisma";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();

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

    const params = await context.params;
    const body = await request.json();
    const { action, newDate, newTime } = body;

    // Find the booking
    const booking = await prisma.booking.findUnique({
      where: { id: params.id },
      include: {
        bookingSlot: true,
        payment: true,
      },
    });

    if (!booking) {
      return NextResponse.json(
        { error: "Booking not found" },
        { status: 404 }
      );
    }

    let updatedBooking;

    switch (action) {
      case "confirm": {
        if (booking.status === "Confirmed") {
          return NextResponse.json(
            { error: "Booking is already confirmed" },
            { status: 400 }
          );
        }

        // Update booking status to Confirmed
        updatedBooking = await prisma.$transaction(async (tx) => {
          const updated = await tx.booking.update({
            where: { id: params.id },
            data: {
              status: "Confirmed",
              paymentStatus: "Paid",
            },
          });

          // Update payment if exists
          if (booking.payment) {
            await tx.payment.update({
              where: { id: booking.payment.id },
              data: {
                paymentStatus: "Paid",
                status: "Paid",
              },
            });
          }

          return updated;
        });
        break;
      }

      case "cancel": {
        if (booking.status === "Cancelled") {
          return NextResponse.json(
            { error: "Booking is already cancelled" },
            { status: 400 }
          );
        }

        // Cancel booking and release slot
        updatedBooking = await prisma.$transaction(async (tx) => {
          // Update booking
          const updated = await tx.booking.update({
            where: { id: params.id },
            data: {
              status: "Cancelled",
            },
          });

          // Release the booking slot
          if (booking.bookingSlotId) {
            await tx.bookingSlot.update({
              where: { id: booking.bookingSlotId },
              data: {
                isBooked: false,
                bookedBy: null,
              },
            });
          }

          // Update payment status
          if (booking.payment) {
            await tx.payment.update({
              where: { id: booking.payment.id },
              data: {
                paymentStatus: "Refunded",
              },
            });
          }

          return updated;
        });
        break;
      }

      case "reschedule": {
        if (!newDate || !newTime) {
          return NextResponse.json(
            { error: "New date and time are required for rescheduling" },
            { status: 400 }
          );
        }

        if (booking.status === "Cancelled") {
          return NextResponse.json(
            { error: "Cannot reschedule a cancelled booking" },
            { status: 400 }
          );
        }

        // Fetch service duration for accurate slot calculation
        const service = await prisma.service.findUnique({
          where: { id: booking.serviceId },
          select: { duration: true },
        });

        if (!service) {
          return NextResponse.json(
            { error: "Service not found" },
            { status: 404 }
          );
        }

        const serviceDuration = service.duration;

        // Calculate end time based on service duration
        const [startHours, startMinutes] = newTime.split(":").map(Number);
        const startTotalMinutes = startHours * 60 + startMinutes;
        const endTotalMinutes = startTotalMinutes + serviceDuration;
        const endHours = Math.floor(endTotalMinutes / 60);
        const endMins = endTotalMinutes % 60;
        const endTime = `${endHours.toString().padStart(2, "0")}:${endMins.toString().padStart(2, "0")}`;

        // Check if the new slot is available (considering full service duration)
        const newDateObj = new Date(newDate);
        const existingSlot = await prisma.bookingSlot.findFirst({
          where: {
            serviceId: booking.serviceId,
            date: newDateObj,
            startTime: newTime,
            isBooked: true,
            ...(booking.bookingSlotId ? { NOT: { id: booking.bookingSlotId } } : {}),
          },
        });

        if (existingSlot) {
          return NextResponse.json(
            { error: "The requested time slot is already booked" },
            { status: 409 }
          );
        }

        // Reschedule the booking
        updatedBooking = await prisma.$transaction(async (tx) => {
          // Release old slot
          if (booking.bookingSlotId) {
            await tx.bookingSlot.update({
              where: { id: booking.bookingSlotId },
              data: {
                isBooked: false,
                bookedBy: null,
              },
            });
          }

          // Find or create new slot with correct duration
          let newSlot = await tx.bookingSlot.findFirst({
            where: {
              serviceId: booking.serviceId,
              date: newDateObj,
              startTime: newTime,
            },
          });

          if (!newSlot) {
            newSlot = await tx.bookingSlot.create({
              data: {
                serviceId: booking.serviceId,
                date: newDateObj,
                startTime: newTime,
                endTime,
                isBooked: true,
                bookedBy: booking.userId,
              },
            });
          } else {
            // Verify existing slot matches required duration
            if (newSlot.endTime !== endTime) {
              return NextResponse.json(
                { error: "Existing slot duration does not match service duration" },
                { status: 409 }
              );
            }
            await tx.bookingSlot.update({
              where: { id: newSlot.id },
              data: {
                isBooked: true,
                bookedBy: booking.userId,
              },
            });
          }

          // Update booking with new slot and date/time
          const updated = await tx.booking.update({
            where: { id: params.id },
            data: {
              bookingSlotId: newSlot.id,
              appointmentDate: newDateObj,
              appointmentTime: newTime,
            },
          });

          return updated;
        });
        break;
      }

      default:
        return NextResponse.json(
          { error: "Invalid action. Supported actions: confirm, cancel, reschedule" },
          { status: 400 }
        );
    }

    return NextResponse.json({
      success: true,
      booking: updatedBooking,
      message: `Booking ${action}ed successfully`,
    });
  } catch (error) {
    console.error("Error updating booking:", error);
    return NextResponse.json(
      { error: "Failed to update booking" },
      { status: 500 }
    );
  }
}