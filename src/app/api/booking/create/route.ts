import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      serviceId,
      userId,
      bookingSlotId,
      fullName,
      email,
      mobileNumber,
      ageOrDob,
      appointmentDate,
      appointmentTime,
      bookingAmount,
    } = body;

    // Validate required fields
    if (
      !serviceId ||
      !userId ||
      !bookingSlotId ||
      !fullName ||
      !email ||
      !mobileNumber ||
      !appointmentDate ||
      !appointmentTime ||
      !bookingAmount
    ) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // 1. Check if the booking slot is already booked
    const slot = await prisma.bookingSlot.findUnique({
      where: { id: bookingSlotId },
    });

    if (!slot) {
      return NextResponse.json(
        { error: "Booking slot not found" },
        { status: 404 }
      );
    }

    if (slot.isBooked && slot.bookedBy !== userId) {
      return NextResponse.json(
        { error: "Time slot is already booked by another user" },
        { status: 409 }
      );
    }

    // 2. Check if user already has a pending booking for this slot
    const existingBooking = await prisma.booking.findFirst({
      where: {
        bookingSlotId,
        status: "Pending Payment",
      },
    });

    if (existingBooking) {
      return NextResponse.json(
        { error: "A booking already exists for this slot" },
        { status: 409 }
      );
    }

    // Start a database transaction
    const result = await prisma.$transaction(async (tx) => {
      // 3. Create or update the booking slot (mark as reserved)
      await tx.bookingSlot.update({
        where: { id: bookingSlotId },
        data: {
          isBooked: true,
          bookedBy: userId,
        },
      });

      // 4. Create the booking record
      const bookingId = `DOONSPA-${Date.now()}-${Math.random()
        .toString(36)
        .substring(2, 8).toUpperCase()}`;

      const booking = await tx.booking.create({
        data: {
          userId,
          serviceId,
          bookingSlotId,
          fullName,
          email,
          mobileNumber,
          ageOrDob,
          appointmentDate: new Date(appointmentDate),
          appointmentTime,
          bookingAmount,
          bookingId,
          status: "Pending Payment",
          paymentStatus: "Pending",
        },
      });

      // 5. Create payment record
      const orderId = `order_${Date.now()}_${Math.random()
        .toString(36)
        .substring(2, 10).toUpperCase()}`;
      const paymentId = `pay_${Date.now()}_${Math.random()
        .toString(36)
        .substring(2, 10).toUpperCase()}`;

      const payment = await tx.payment.create({
        data: {
          bookingId: booking.id,
          userId,
          orderId,
          paymentId,
          razorpayOrderId: "",
          razorpayPaymentId: "",
          amount: bookingAmount,
          currency: "INR",
          status: "Pending",
          paymentStatus: "Pending",
        },
      });

      return { booking, payment };
    });

    return NextResponse.json({
      success: true,
      booking: result.booking,
      payment: result.payment,
    });
  } catch (error) {
    console.error("Error creating booking:", error);
    return NextResponse.json(
      { error: "Failed to create booking" },
      { status: 500 }
    );
  }
}