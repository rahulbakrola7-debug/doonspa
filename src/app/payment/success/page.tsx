"use client";

import { useEffect, useState, Suspense } from "react";
import Link from "next/link";

interface BookingData {
  id: string;
  bookingId: string;
  amount: number;
  status: string;
  paymentStatus: string;
  service: {
    name: string;
    duration: number;
  };
  bookingSlot: {
    startTime: string;
    endTime: string;
  };
}

function PaymentSuccessContent() {
  const [booking, setBooking] = useState<BookingData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [bookingId] = useState<string | null>(() => {
    if (typeof window !== "undefined") {
      return new URLSearchParams(window.location.search).get("bookingId");
    }
    return null;
  });

  useEffect(() => {
    const loadBooking = async () => {
      if (!bookingId) {
        setError("Invalid booking ID");
        setLoading(false);
        return;
      }

      try {
        // Use the bookings API with the booking ID
        const response = await fetch(`/api/bookings/${bookingId}`);
        if (!response.ok) throw new Error("Failed to fetch booking");
        const data = await response.json();
        if (data.success && data.booking) {
          setBooking(data.booking);
        } else {
          throw new Error("Booking not found");
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load booking");
      } finally {
        setLoading(false);
      }
    };
    loadBooking();
  }, [bookingId]);

  if (loading) {
    return (
      <section className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading booking details...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="min-h-screen bg-background flex items-center justify-center">
        <div className="spa-card p-8 max-w-md w-full mx-4 text-center">
          <div className="text-red-500 mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Error</h2>
          <p className="text-muted-foreground mb-6">{error}</p>
          <Link href="/my-bookings" className="btn-spa-primary inline-block">
            View My Bookings
          </Link>
        </div>
      </section>
    );
  }

  if (!booking) {
    return (
      <section className="min-h-screen bg-background flex items-center justify-center">
        <div className="spa-card p-8 max-w-md w-full mx-4 text-center">
          <p className="text-muted-foreground mb-4">Booking not found</p>
          <Link href="/my-bookings" className="btn-spa-primary inline-block">
            View My Bookings
          </Link>
        </div>
      </section>
    );
  }

  const isConfirmed = booking.status === "Confirmed" || booking.paymentStatus === "Paid";

  return (
    <section className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <header className="mb-12 text-center">
          <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-6 ${
            isConfirmed ? "bg-green-100 text-green-600" : "bg-yellow-100 text-yellow-600"
          }`}>
            {isConfirmed ? (
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            )}
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground tracking-tight mb-4">
            {isConfirmed ? "Booking Confirmed!" : "Payment Pending"}
          </h1>
          <p className="text-lg text-muted-foreground">
            {isConfirmed
              ? "Your appointment has been successfully booked. You will receive a confirmation email shortly."
              : "Your payment is being processed. Please check back shortly for confirmation."}
          </p>
        </header>

        <div className="max-w-3xl mx-auto">
          {/* Booking Details Card */}
          <div className="spa-card p-8 mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
              <span className="text-primary">📋</span> Booking Details
            </h2>

            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-4 rounded-xl bg-muted/30">
                <span className="text-muted-foreground">Booking ID</span>
                <span className="font-mono font-medium text-primary mt-2 sm:mt-0">{booking.bookingId}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-4 rounded-xl bg-muted/30">
                <span className="text-muted-foreground">Service</span>
                <span className="font-medium mt-2 sm:mt-0">{booking.service.name}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-4 rounded-xl bg-muted/30">
                <span className="text-muted-foreground">Duration</span>
                <span className="font-medium mt-2 sm:mt-0">{booking.service.duration} minutes</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-4 rounded-xl bg-muted/30">
                <span className="text-muted-foreground">Date & Time</span>
                <span className="font-medium mt-2 sm:mt-0">
                  {new Date(booking.bookingSlot.startTime).toLocaleDateString("en-IN", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                  at {new Date(booking.bookingSlot.startTime).toLocaleTimeString("en-IN", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-4 rounded-xl bg-muted/30">
                <span className="text-muted-foreground">Status</span>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium mt-2 sm:mt-0 ${
                    isConfirmed
                      ? "bg-green-100 text-green-800"
                      : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {booking.status}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-4 rounded-xl bg-muted/30">
                <span className="text-muted-foreground">Payment</span>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium mt-2 sm:mt-0 ${
                    booking.paymentStatus === "Paid"
                      ? "bg-green-100 text-green-800"
                      : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {booking.paymentStatus === "Paid" ? "Paid" : "Pending"}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-4 rounded-xl bg-muted/30 border-t border-muted/30 pt-4">
                <span className="text-muted-foreground">Amount Paid</span>
                <span className="text-2xl font-bold text-primary mt-2 sm:mt-0">
                  ₹{(booking.amount / 100).toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/my-bookings" className="btn-spa-primary text-center">
              View My Bookings
            </Link>
            <Link href="/booking" className="btn-spa-secondary text-center">
              Book Another Appointment
            </Link>
          </div>

          {/* Additional Info */}
          <div className="mt-12 p-6 rounded-xl border border-muted/30">
            <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="text-primary">ℹ️</span> What&apos;s Next?
            </h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span>Your appointment is {isConfirmed ? "confirmed" : "pending confirmation"}.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span>You will receive a confirmation email with booking details.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span>Please arrive 10 minutes before your scheduled time.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span>Bring a valid ID for verification.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span>To reschedule or cancel, visit <strong>My Bookings</strong>.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={
      <section className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading booking details...</p>
        </div>
      </section>
    }>
      <PaymentSuccessContent />
    </Suspense>
  );
}