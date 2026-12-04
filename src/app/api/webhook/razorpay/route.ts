import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import crypto from "crypto";

const WEBHOOK_SECRET = process.env.RAZORPAY_WEBHOOK_SECRET || "";

// In-memory storage for webhook event IDs to prevent duplicate processing
// In production, use Redis or a database
const processedWebhookEvents = new Set();

export async function POST(request: Request) {
  try {
    const body = await request.text();
    const headers = request.headers;
    const signature = headers.get("x-razorpay-signature") || "";

    // Verify webhook signature
    const validSignature = crypto
      .createHmac("sha256", WEBHOOK_SECRET)
      .update(body)
      .digest("hex");

    if (validSignature !== signature) {
      return NextResponse.json(
        { error: "Invalid webhook signature" },
        { status: 400 }
      );
    }

    const payload = JSON.parse(body);
    const { event, payload: payloadData } = payload;

    // Prevent duplicate webhook processing
    if (processedWebhookEvents.has(event)) {
      return NextResponse.json({
        success: true,
        message: "Webhook event already processed",
      });
    }

    processedWebhookEvents.add(event);

    // Handle different event types
    switch (event) {
      case "payment.authorized": {
        const { order_id, payment_id } = payloadData;

        // Update payment and booking records
        await prisma.payment.updateMany({
          where: { razorpayOrderId: order_id },
          data: {
            razorpayPaymentId: payment_id,
            status: "Paid",
            paymentStatus: "Paid",
          },
        });

        await prisma.booking.updateMany({
          where: { orderId: order_id },
          data: {
            status: "Confirmed",
            paymentStatus: "Paid",
          },
        });

        break;
      }

      case "payment.captured": {
        const { order_id, payment_id } = payloadData;

        // Payment captured - already handled above or update status
        await prisma.payment.updateMany({
          where: { razorpayOrderId: order_id },
          data: {
            razorpayPaymentId: payment_id,
            status: "Paid",
            paymentStatus: "Paid",
          },
        });

        break;
      }

      case "payment.failed": {
        const { order_id } = payloadData;

        // Handle payment failure
        await prisma.payment.updateMany({
          where: { razorpayOrderId: order_id },
          data: {
            status: "Failed",
            paymentStatus: "Failed",
          },
        });

        // Release the booking slot - find booking by orderId, then update the slot
        const booking = await prisma.booking.findFirst({
          where: { orderId: order_id },
          include: { bookingSlot: true },
        });

        if (booking?.bookingSlotId) {
          await prisma.bookingSlot.update({
            where: { id: booking.bookingSlotId },
            data: {
              isBooked: false,
              bookedBy: null,
            },
          });
        }

        break;
      }

      case "refund.processed": {
        const { payment_id } = payloadData;

        // Handle refund
        await prisma.payment.updateMany({
          where: { razorpayPaymentId: payment_id },
          data: {
            paymentStatus: "Partially Refunded",
          },
        });

        break;
      }

      default:
        // Unknown event type - log and acknowledge
        break;
    }

    return NextResponse.json({
      success: true,
      message: `Webhook event ${event} processed successfully`,
    });
  } catch (error) {
    console.error("Error processing webhook:", error);
    return NextResponse.json(
      { error: "Failed to process webhook" },
      { status: 500 }
    );
  }
}