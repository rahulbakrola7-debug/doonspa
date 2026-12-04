import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import crypto from "crypto";

const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || "";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
      bookingId,
    } = body;

    // Verify Razorpay signature
    const signedData = `${razorpayOrderId}|${razorpayPaymentId}`;
    const expectedSignature = crypto
      .createHmac("sha256", RAZORPAY_KEY_SECRET)
      .update(signedData)
      .digest("hex");

    if (expectedSignature !== razorpaySignature) {
      return NextResponse.json(
        { error: "Invalid payment signature" },
        { status: 400 }
      );
    }

    // Start a database transaction to update booking and payment
    await prisma.$transaction(async (tx) => {
      // Update the payment record using orderId
      await tx.payment.update({
        where: { orderId: razorpayOrderId },
        data: {
          razorpayPaymentId,
          status: "Paid",
          paymentStatus: "Paid",
        },
      });

      // Update the booking record
      await tx.booking.update({
        where: { id: bookingId },
        data: {
          status: "Confirmed",
          paymentStatus: "Paid",
        },
      });

      return { success: true };
    });

    return NextResponse.json({
      success: true,
      message: "Payment verified and booking confirmed",
    });
  } catch (error) {
    console.error("Error verifying payment:", error);
    return NextResponse.json(
      { error: "Failed to verify payment" },
      { status: 500 }
    );
  }
}