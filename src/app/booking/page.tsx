"use client";

import Link from "next/link";
import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";

interface Service {
  id: string;
  name: string;
  price: number;
  duration: number;
}

interface User {
  id: string;
  name?: string | null;
  email?: string | null;
}

interface BookingSlot {
  id: string;
  startTime: string;
  endTime: string;
  isBooked: boolean;
  available: boolean;
}

export default function BookingPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loadingServices, setLoadingServices] = useState(true);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [availableSlots, setAvailableSlots] = useState<BookingSlot[]>([]);
  const [loading, setLoading] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  const fetchServices = useCallback(async () => {
    try {
      const response = await fetch("/api/services");
      if (!response.ok) throw new Error("Failed to fetch services");
      const data = await response.json();
      setServices(data.services || []);
    } catch (err) {
      console.error("Error fetching services:", err);
    } finally {
      setLoadingServices(false);
    }
  }, []);

  const fetchUser = useCallback(async () => {
    try {
      const response = await fetch("/api/auth/me");
      if (response.ok) {
        const data = await response.json();
        if (data.authenticated) {
          setUser(data.user);
        }
      }
    } catch (err) {
      console.error("Error fetching user:", err);
    }
  }, []);

  // Fetch services and user on mount
  useEffect(() => {
    const loadInitialData = async () => {
      await fetchServices();
      await fetchUser();
    };
    loadInitialData();
  }, [fetchServices, fetchUser]);

  const fetchAvailableSlots = async (serviceId: string, date: Date) => {
    setLoading(true);

    try {
      const dateStr = date.toISOString().split("T")[0];
      const response = await fetch(
        `/api/booking/slots/${serviceId}?date=${dateStr}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch available slots");
      }

      const data = await response.json();
      setAvailableSlots(data.slots || []);
    } catch (err) {
      console.error("Error fetching slots:", err);
      setAvailableSlots([]);
    } finally {
      setLoading(false);
    }
  };

  const handleServiceSelect = (serviceId: string) => {
    setSelectedService(serviceId);
    setSelectedDate(null);
    setAvailableSlots([]);
    setSelectedTime(null);
  };

  const handleBooking = async () => {
    if (!selectedService || !selectedDate || !selectedTime || !user) return;

    setBookingLoading(true);
    setBookingError(null);

    try {
      const dateStr = selectedDate.toISOString().split("T")[0];

      // Find the booking slot ID for the selected time
      const selectedSlot = availableSlots.find(slot => slot.startTime === selectedTime);
      if (!selectedSlot) {
        throw new Error("Selected time slot not found");
      }

      const selectedServiceData = services.find(s => s.id === selectedService);
      if (!selectedServiceData) {
        throw new Error("Selected service not found");
      }

      // Get booking amount from service price (or could fetch from SiteSettings)
      const bookingAmount = selectedServiceData.price;

      const response = await fetch("/api/booking/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: selectedService,
          userId: user.id,
          bookingSlotId: selectedSlot.id,
          fullName: user.name || "Customer",
          email: user.email || "",
          mobileNumber: "9999999999", // Would need to be collected from user profile
          ageOrDob: "25", // Would need to be collected from user profile
          appointmentDate: dateStr,
          appointmentTime: selectedTime,
          bookingAmount,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to create booking");
      }

      // Redirect to payment page with booking ID
      router.push(`/payment?bookingId=${data.booking.id}&amount=${data.booking.amount}`);
    } catch (err) {
      setBookingError(err instanceof Error ? err.message : "Failed to create booking");
    } finally {
      setBookingLoading(false);
    }
  };

  if (loadingServices) {
    return (
      <section className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading services...</p>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <header className="mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground tracking-tight">
            Book Appointment
          </h1>
          <p className="text-lg text-muted-foreground mt-4">
            Select your service, date, and time slot
          </p>
        </header>

        {/* Services Selection Section */}
        {!selectedService && (
          <div className="spa-card p-6 mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Select Service
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((service) => (
                <div
                  key={service.id}
                  onClick={() => handleServiceSelect(service.id)}
                  className={`p-4 rounded-xl cursor-pointer transition-all ${
                    selectedService === service.id
                      ? "bg-primary/10 text-primary border-primary border"
                      : "border-muted/50 hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <h3 className="font-medium">{service.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    ₹{(service.price / 100).toFixed(2)} ({service.duration} min)
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Selected Service Display */}
        {selectedService && (
          <div className="spa-card p-6 mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  Selected Service
                </h2>
                <p className="text-primary font-medium">
                  {services.find((s) => s.id === selectedService)?.name || "N/A"}
                </p>
                <p className="text-sm text-muted-foreground">
                  Duration: {services.find((s) => s.id === selectedService)?.duration} min
                </p>
              </div>
              <button
                onClick={() => setSelectedService(null)}
                className="text-primary hover:underline text-sm"
              >
                Change
              </button>
            </div>
          </div>
        )}

        {/* Date Selection Section */}
        {selectedService && !selectedDate && (
          <div className="spa-card p-6 mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Select Date
            </h2>
            <p className="text-muted-foreground mb-4">
              Available slots for {services.find((s) => s.id === selectedService)?.name}
            </p>
            <div className="grid grid-cols-7 gap-2 mb-4">
              <div className="text-primary">Su</div>
              <div className="text-muted-foreground">Mo</div>
              <div className="text-muted-foreground">Tu</div>
              <div className="text-muted-foreground">We</div>
              <div className="text-muted-foreground">Th</div>
              <div className="text-muted-foreground">Fr</div>
              <div className="text-primary">Sa</div>
            </div>
            <div className="grid grid-cols-7 gap-2">
              {[15, 16, 17, 18, 19, 20, 21].map((day) => (
                <button
                  key={day}
                  onClick={() => {
                    const date = new Date();
                    date.setDate(day);
                    setSelectedDate(date);
                    fetchAvailableSlots(selectedService!, date);
                  }}
                  className="p-2 rounded bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                >
                  {day}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Time Slots Section */}
        {selectedService && selectedDate && availableSlots.length > 0 && (
          <div className="spa-card p-6 mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Select Time Slot
            </h2>
            <p className="text-muted-foreground mb-4">
              Available time slots for {new Date(selectedDate).toLocaleDateString()}
            </p>
            <div className="grid grid-cols-2 gap-3">
              {availableSlots
                .filter((slot) => slot.available)
                .map((slot) => (
                  <button
                    key={slot.startTime}
                    onClick={() => setSelectedTime(slot.startTime)}
                    className={`p-3 rounded-xl border transition-colors ${
                      selectedTime === slot.startTime
                        ? "bg-primary border-primary text-white"
                        : "border-primary/20 text-primary hover:bg-primary/10"
                    }`}
                  >
                    {slot.startTime}
                  </button>
                ))}
            </div>
          </div>
        )}

        {/* No available slots */}
        {selectedService && selectedDate && availableSlots.filter(s => s.available).length === 0 && !loading && (
          <div className="spa-card p-6 text-center">
            <p className="text-muted-foreground">
              No time slots available for this date. Please select another date.
            </p>
          </div>
        )}

        {/* Loading state */}
        {selectedService && selectedDate && loading && (
          <div className="spa-card p-6 text-center">
            <p className="text-muted-foreground">Loading available slots...</p>
          </div>
        )}

        {/* Booking Summary Section */}
        {selectedService && selectedDate && availableSlots.length > 0 && (
          <div className="spa-card p-8 mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Booking Summary
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-medium text-foreground mb-4">
                  Selected Service
                </h3>
                <p className="text-primary font-medium">
                  {services.find((s) => s.id === selectedService)?.name || "N/A"}
                </p>
                <p className="text-muted-foreground">
                  Duration: {services.find((s) => s.id === selectedService)?.duration} min
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-foreground mb-4">
                  Appointment Date & Time
                </h3>
                <p className="text-primary font-medium">
                  {new Date(selectedDate).toLocaleDateString("en-IN", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
                <p className="text-muted-foreground">
                  Appointment Time: {selectedTime || "Select a time slot above"}
                </p>
              </div>
            </div>

            <div className="mt-8 p-6 rounded-xl border bg-primary/5 text-primary">
              <h3 className="text-lg font-bold text-primary mb-2">
                Booking Amount
              </h3>
              <p className="text-3xl font-bold text-primary">
                ₹{(services.find((s) => s.id === selectedService)?.price || 0) / 100}
              </p>
              <p className="text-sm text-primary/80">
                Default booking amount (configurable by admin)
              </p>
            </div>

            {bookingError && (
              <div className="mt-4 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800">
                {bookingError}
              </div>
            )}

            <button
              onClick={handleBooking}
              disabled={bookingLoading || !selectedTime}
              className={`mt-6 w-full px-8 py-4 rounded-xl font-medium text-lg transition-colors ${
                bookingLoading || !selectedTime
                  ? "bg-muted text-muted-foreground cursor-not-allowed"
                  : "btn-spa-primary hover:scale-105"
              }`}
            >
              {bookingLoading ? "Processing..." : "Confirm & Pay Deposit"}
            </button>
          </div>
        )}

        <Link
          href="/"
          className="mt-8 inline-block px-6 py-3 rounded-xl text-primary font-medium border border-primary hover:bg-primary/10 transition-colors"
        >
          ← Back to Services
        </Link>
      </div>
    </section>
  );
}