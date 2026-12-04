// Type declarations for DoonSpa application
// This file provides shared types used across the application

export type UserRole = "CUSTOMER" | "ADMIN";

export type BookingStatus = "Pending Payment" | "Confirmed" | "Cancelled" | "Completed";
export type PaymentStatus = "Pending" | "Paid" | "Failed" | "Partially Refunded" | "Refunded" | "Authorized";

// API response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Session types for NextAuth
export interface AuthSessionUser {
  id: string;
  name?: string | null;
  email: string;
  image?: string | null;
  role?: UserRole;
}

export interface AuthSession {
  user: AuthSessionUser;
  expires: string;
}

// Service types
export interface Service {
  id: string;
  name: string;
  description?: string | null;
  price: number; // in paise
  duration: number; // in minutes
  imageUrl?: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Booking types
export interface Booking {
  id: string;
  userId: string;
  serviceId: string;
  bookingSlotId?: string | null;
  fullName: string;
  email: string;
  mobileNumber: string;
  ageOrDob: string;
  appointmentDate: string;
  appointmentTime: string;
  bookingAmount: number; // in paise
  bookingId: string;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  paymentId?: string | null;
  orderId?: string | null;
  createdAt: string;
  updatedAt: string;
}

// Payment types
export interface Payment {
  id: string;
  bookingId: string;
  userId: string;
  orderId: string;
  paymentId: string;
  razorpayOrderId: string;
  razorpayPaymentId: string;
  amount: number; // in paise
  currency: string;
  status: string;
  paymentStatus: PaymentStatus;
  createdAt: string;
  updatedAt: string;
}

// Booking slot types
export interface BookingSlot {
  id: string;
  serviceId: string;
  date: string;
  startTime: string;
  endTime: string;
  isBooked: boolean;
  bookedBy?: string | null;
  createdAt: string;
}

// Time slot for booking
export interface TimeSlot {
  time: string;
  available: boolean;
}