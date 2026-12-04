"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface Booking {
  id: string;
  status: string;
  createdAt: string;
  service: {
    name: string;
    duration: number;
  };
  bookingSlot: {
    startTime: string;
    endTime: string;
  };
  payment: {
    status: string;
    amount: number;
    paymentMethod: string;
  };
}

interface User {
  id: string;
}

export default function MyBookingsPage() {
  const [user, setUser] = useState<User | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check authentication
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        if (data.authenticated) {
          setUser(data.user);
          // Fetch bookings for this user
          fetch(`/api/bookings/user/${data.user?.id}`)
            .then((res) => res.json())
            .then((data) => {
              if (data.success) {
                setBookings(data.bookings);
              }
            })
            .catch(() => {
              // Error handled silently
            })
            .finally(() => setLoading(false));
        } else {
          setLoading(false);
        }
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="animate-spin text-primary">Loading...</span>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-center text-muted-foreground mb-4">
            Please log in to view your bookings
          </p>
          <Link href="/login" className="btn-spa-primary inline-block">
            Log In
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <header className="mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground tracking-tight">
            My Bookings
          </h1>
          <p className="text-lg text-muted-foreground mt-4">
            View your appointment history
          </p>
        </header>

        
        {bookings.length === 0 && (
          <div className="spa-card p-8 text-center">
            <p className="text-muted-foreground mb-4">
              No bookings found. Book your first appointment today!
            </p>
            <Link href="/booking" className="btn-spa-primary inline-block">
              Book Appointment
            </Link>
          </div>
        )}

        {bookings.length > 0 && (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="spa-card p-6"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-2">
                      {booking.service.name}
                    </h3>
                    <p className="text-muted-foreground">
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
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      booking.status === "CONFIRMED"
                        ? "bg-green-100 text-green-800"
                        : booking.status === "CANCELLED"
                        ? "bg-red-100 text-red-800"
                        : booking.status === "COMPLETED"
                        ? "bg-secondary-100 text-secondary-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {booking.status}
                  </span>
                </div>
                <div className="flex flex-wrap gap-4 mt-4 pt-4 border-t border-muted/30 text-sm text-muted-foreground">
                  <span>Duration: {booking.service.duration} min</span>
                  <span>
                    Payment: {booking.payment.status === "CAPTURED" ? "Paid" : booking.payment.status} •
                    ₹{(booking.payment.amount / 100).toLocaleString()}
                  </span>
                  <span>Method: {booking.payment.paymentMethod}</span>
                  <span>Booking ID: {booking.id.slice(0, 8)}...</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}