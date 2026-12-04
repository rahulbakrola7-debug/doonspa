"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface User {
  id: string;
  name?: string | null;
  email?: string | null;
  role?: string;
}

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

export default function MyAccountPage() {
  const [user, setUser] = useState<User | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        if (data.authenticated) {
          setUser(data.user);
        }
      })
      .catch(() => {
        // Error handled by redirect to login
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (user) {
      fetch(`/api/bookings/user/${user.id}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.success) {
            setBookings(data.bookings);
          }
        })
        .catch(() => {
          // Error handled silently - user sees their profile anyway
        });
    }
  }, [user]);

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
            Please log in to view your account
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
            My Account
          </h1>
          <p className="text-lg text-muted-foreground mt-4">
            Manage your profile and bookings
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="spa-card p-6">
            <h2 className="text-2xl font-bold text-foreground mb-6">Profile Information</h2>
            <div className="space-y-4">
              <div>
                <p className="text-muted-foreground">Full Name</p>
                <p className="text-foreground font-medium">{user?.name || "Not set"}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Email</p>
                <p className="text-foreground font-medium">{user?.email || "Not set"}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Role</p>
                <p className="text-foreground font-medium capitalize">{user?.role?.toLowerCase() || "Customer"}</p>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-muted/30">
              <Link href="/my-bookings" className="btn-spa-secondary w-full inline-block text-center">
                View All Bookings
              </Link>
            </div>
          </div>

          <div className="spa-card p-6">
            <h2 className="text-2xl font-bold text-foreground mb-6">Recent Bookings</h2>
            {bookings.length === 0 ? (
              <div className="space-y-4">
                <p className="text-muted-foreground text-center py-8">
                  No bookings found. Book your first appointment today!
                </p>
                <Link href="/booking" className="btn-spa-primary w-full inline-block text-center">
                  Book Appointment
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {bookings.slice(0, 5).map((booking) => (
                  <div key={booking.id} className="border border-muted/30 rounded-xl p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-foreground">{booking.service.name}</h3>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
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
                    <div className="text-sm text-muted-foreground space-y-1">
                      <p>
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
                      <p>Duration: {booking.service.duration} min</p>
                      <p>
                        Payment: {booking.payment.status === "CAPTURED" ? "Paid" : booking.payment.status} •
                        ₹{(booking.payment.amount / 100).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
                {bookings.length > 5 && (
                  <Link href="/my-bookings" className="text-primary font-medium text-sm hover:underline block text-center mt-4">
                    View all {bookings.length} bookings →
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}