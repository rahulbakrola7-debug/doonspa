"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter } from "next/navigation";

interface BookingData {
  id: string;
  bookingId: string;
  amount: number;
  service: {
    name: string;
    duration: number;
  };
  bookingSlot: {
    startTime: string;
    endTime: string;
  };
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  handler: (response: RazorpayResponse) => void;
  prefill: {
    name: string;
    email: string;
    contact: string;
  };
  theme: {
    color: string;
  };
  modal: {
    ondismiss: () => void;
  };
}

interface RazorpayResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface WindowWithRazorpay extends Window {
  Razorpay: new (options: RazorpayOptions) => {
    open: () => void;
  };
}

function PaymentContent() {
  const router = useRouter();
  const [booking, setBooking] = useState<BookingData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [paymentLoading, setPaymentLoading] = useState(false);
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
        const response = await fetch(`/api/bookings/user/${bookingId}`);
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

  const initiatePayment = async () => {
    if (!booking) return;

    setPaymentLoading(true);
    setError(null);

    try {
      // Create Razorpay order
      const response = await fetch("/api/payment/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookingId: booking.id,
          amount: booking.amount,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to create payment order");
      }

      // Load Razorpay script
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      document.body.appendChild(script);

      script.onload = () => {
        const options: RazorpayOptions = {
          key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "",
          amount: data.order.amount,
          currency: data.order.currency,
          name: "DoonSpa",
          description: `Booking: ${booking.service.name}`,
          order_id: data.order.id,
          handler: async (response: RazorpayResponse) => {
            // Verify payment on our server
            await verifyPayment(response, booking.id);
          },
          prefill: {
            name: "Customer",
            email: "customer@example.com",
            contact: "9999999999",
          },
          theme: {
            color: "#0e6b3e", // Primary sage color
          },
          modal: {
            ondismiss: () => {
              setPaymentLoading(false);
              setError("Payment cancelled");
            },
          },
        };

        const razorpay = new (window as unknown as WindowWithRazorpay).Razorpay(options);
        razorpay.open();
      };

      script.onerror = () => {
        setPaymentLoading(false);
        setError("Failed to load payment gateway");
      };
    } catch (err) {
      setPaymentLoading(false);
      setError(err instanceof Error ? err.message : "Failed to initiate payment");
    }
  };

const verifyPayment = async (razorpayResponse: RazorpayResponse, bookingId: string) => {
    try {
      const response = await fetch("/api/payment/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          razorpayOrderId: razorpayResponse.razorpay_order_id,
          razorpayPaymentId: razorpayResponse.razorpay_payment_id,
          razorpaySignature: razorpayResponse.razorpay_signature,
          bookingId,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Payment verification failed");
      }

      // Redirect to success page
      router.push(`/payment/success?bookingId=${bookingId}`);
    } catch (err) {
      setPaymentLoading(false);
      setError(err instanceof Error ? err.message : "Payment verification failed");
    }
  };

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
          <h2 className="text-2xl font-bold text-foreground mb-2">Payment Error</h2>
          <p className="text-muted-foreground mb-6">{error}</p>
          <button
            onClick={() => router.push("/booking")}
            className="btn-spa-primary"
          >
            Back to Booking
          </button>
        </div>
      </section>
    );
  }

  if (!booking) {
    return (
      <section className="min-h-screen bg-background flex items-center justify-center">
        <div className="spa-card p-8 max-w-md w-full mx-4 text-center">
          <p className="text-muted-foreground">Booking not found</p>
          <button
            onClick={() => router.push("/booking")}
            className="btn-spa-primary mt-4"
          >
            Back to Booking
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <header className="mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground tracking-tight">
            Payment
          </h1>
          <p className="text-lg text-muted-foreground mt-4">
            Complete your booking deposit
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Booking Summary */}
          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Booking Summary
            </h2>

            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Service</span>
                <span className="font-medium">{booking.service.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Duration</span>
                <span className="font-medium">{booking.service.duration} minutes</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Date & Time</span>
                <span className="font-medium">
                  {new Date(booking.bookingSlot.startTime).toLocaleDateString("en-IN", {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                  at {new Date(booking.bookingSlot.startTime).toLocaleTimeString("en-IN", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Booking ID</span>
                <span className="font-medium">{booking.bookingId}</span>
              </div>
            </div>

            <div className="mt-8 p-6 rounded-xl border bg-primary/5 text-primary">
              <h3 className="text-lg font-bold text-primary mb-2">
                Amount to Pay
              </h3>
              <p className="text-4xl font-bold text-primary">
                ₹{(booking.amount / 100).toLocaleString()}
              </p>
              <p className="text-sm text-primary/80">
                Default booking amount (configurable by admin)
              </p>
            </div>
          </div>

          {/* Payment Section */}
          <div className="spa-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Pay Deposit
            </h2>

            <div className="space-y-4">
              <p className="text-muted-foreground">
                You will be redirected to Razorpay to securely complete your payment.
                We accept all major credit/debit cards, UPI, net banking, and wallets.
              </p>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="p-3 rounded-xl border border-muted/30 text-center">
                  <div className="font-bold text-primary">₹1,000</div>
                  <div className="text-xs text-muted-foreground">Deposit</div>
                </div>
                <div className="p-3 rounded-xl border border-muted/30 text-center">
                  <div className="font-bold text-primary">₹{(booking.amount / 100).toLocaleString()}</div>
                  <div className="text-xs text-muted-foreground">Total</div>
                </div>
                <div className="p-3 rounded-xl border border-muted/30 text-center">
                  <div className="font-bold text-primary">₹{(booking.amount / 100).toLocaleString()}</div>
                  <div className="text-xs text-muted-foreground">Payable</div>
                </div>
              </div>

              <button
                onClick={initiatePayment}
                disabled={paymentLoading}
                className={`w-full px-8 py-4 rounded-xl font-medium text-lg transition-colors ${
                  paymentLoading
                    ? "bg-muted text-muted-foreground cursor-not-allowed"
                    : "btn-spa-primary hover:scale-105"
                }`}
              >
                {paymentLoading ? "Redirecting to Payment..." : "Pay with Razorpay"}
              </button>

              <p className="text-xs text-center text-muted-foreground">
                By proceeding, you agree to our{" "}
                <a href="/terms" className="underline hover:text-primary">
                  Terms & Conditions
                </a>{" "}
                and{" "}
                <a href="/refund" className="underline hover:text-primary">
                  Refund Policy
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function PaymentPage() {
  return (
    <Suspense fallback={
      <section className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading payment...</p>
        </div>
      </section>
    }>
      <PaymentContent />
    </Suspense>
  );
}