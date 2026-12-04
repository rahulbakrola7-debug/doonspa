"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface Booking {
  id: string;
  bookingId: string;
  appointmentDate: string;
  appointmentTime: string;
  status: string;
  paymentStatus: string;
  fullName: string;
  email: string;
  mobileNumber: string;
  service: {
    name: string;
    price: number;
    duration: number;
  };
  user?: {
    name: string | null;
    email: string;
  };
}

interface Service {
  id: string;
  name: string;
  description: string | null;
  price: number;
  duration: number;
  imageUrl: string | null;
  isActive: boolean;
  _count: {
    bookings: number;
    bookingSlots: number;
  };
}

interface DashboardStats {
  totalBookings: number;
  totalCustomers: number;
  totalServices: number;
  pendingBookings: number;
  confirmedBookings: number;
  cancelledBookings: number;
  completedBookings: number;
  todayBookings: number;
  totalRevenue: number;
}

export default function AdminDashboardPage() {
  const [user, setUser] = useState<{ role: string; name?: string | null; email?: string } | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // UI state
  const [activeTab, setActiveTab] = useState<"dashboard" | "bookings" | "services">("dashboard");
  const [, setShowAddService] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [bookingAction, setBookingAction] = useState<"confirm" | "cancel" | "reschedule" | null>(null);
  const [rescheduleDate, setRescheduleDate] = useState("");
  const [rescheduleTime, setRescheduleTime] = useState("");

  // Form states
  const [serviceForm, setServiceForm] = useState({
    name: "",
    description: "",
    price: "",
    duration: "",
    imageUrl: "",
    isActive: true,
  });
  const [serviceLoading, setServiceLoading] = useState(false);
  const [serviceError, setServiceError] = useState<string | null>(null);
  const [serviceSuccess, setServiceSuccess] = useState<string | null>(null);

  // Pagination
  const [bookingPage, setBookingPage] = useState(1);
  const [servicePage, setServicePage] = useState(1);
  const [totalBookingPages, setTotalBookingPages] = useState(1);
  const [totalServicePages, setTotalServicePages] = useState(1);

  // Fetch dashboard data
  const fetchDashboardData = async () => {
    try {
      const [statsRes, bookingsRes, servicesRes] = await Promise.all([
        fetch("/api/admin/dashboard/stats"),
        fetch("/api/admin/bookings?limit=20"),
        fetch("/api/admin/services?limit=20"),
      ]);

      const [statsData, bookingsData, servicesData] = await Promise.all([
        statsRes.json(),
        bookingsRes.json(),
        servicesRes.json(),
      ]);

      if (statsData.success) setStats(statsData.stats);
      if (bookingsData.success) {
        setBookings(bookingsData.bookings);
        setTotalBookingPages(bookingsData.pagination.totalPages);
      }
      if (servicesData.success) {
        setServices(servicesData.services);
        setTotalServicePages(servicesData.pagination.totalPages);
      }
    } catch (err) {
      console.error("Error fetching dashboard data:", err);
      setError("Failed to load dashboard data");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Check authentication and role
    fetch("/api/auth/signin")
      .then((res) => res.json())
      .then((data) => {
        if (data.authenticated && data.user?.role === "ADMIN") {
          setUser(data.user);
          fetchDashboardData();
        } else {
          setError("Admin access required");
          setIsLoading(false);
        }
      })
      .catch(() => {
        setError("Authentication required");
        setIsLoading(false);
      });
  }, []);

  // Service CRUD operations
  const handleServiceSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServiceLoading(true);
    setServiceError(null);
    setServiceSuccess(null);

    try {
      const url = editingService ? `/api/admin/services/${editingService.id}` : "/api/admin/services";
      const method = editingService ? "PATCH" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: serviceForm.name,
          description: serviceForm.description || null,
          price: parseFloat(serviceForm.price),
          duration: parseInt(serviceForm.duration),
          imageUrl: serviceForm.imageUrl || null,
          isActive: serviceForm.isActive,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to save service");
      }

      setServiceSuccess(editingService ? "Service updated successfully" : "Service created successfully");
      setEditingService(null);
      setShowAddService(false);
      resetServiceForm();
      fetchDashboardData();
    } catch (err) {
      setServiceError(err instanceof Error ? err.message : "Failed to save service");
    } finally {
      setServiceLoading(false);
    }
  };

  const handleEditService = (service: Service) => {
    setEditingService(service);
    setShowAddService(true);
    setServiceForm({
      name: service.name,
      description: service.description || "",
      price: (service.price / 100).toString(),
      duration: service.duration.toString(),
      imageUrl: service.imageUrl || "",
      isActive: service.isActive,
    });
  };

  const handleDeleteService = async (serviceId: string) => {
    if (!confirm("Are you sure you want to delete this service? This action cannot be undone.")) return;

    try {
      const response = await fetch(`/api/admin/services/${serviceId}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to delete service");
      }

      fetchDashboardData();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to delete service");
    }
  };

  const resetServiceForm = () => {
    setServiceForm({
      name: "",
      description: "",
      price: "",
      duration: "",
      imageUrl: "",
      isActive: true,
    });
    setEditingService(null);
    setShowAddService(false);
    setServiceError(null);
    setServiceSuccess(null);
  };

  // Booking actions
  const handleBookingAction = async (action: "confirm" | "cancel" | "reschedule", booking: Booking) => {
    setSelectedBooking(booking);
    setBookingAction(action);

    if (action === "reschedule") {
      setRescheduleDate(booking.appointmentDate.split("T")[0]);
      setRescheduleTime(booking.appointmentTime);
    }
  };

  const executeBookingAction = async () => {
    if (!selectedBooking || !bookingAction) return;

    try {
      const body: Record<string, unknown> = { action: bookingAction };

      if (bookingAction === "reschedule") {
        if (!rescheduleDate || !rescheduleTime) {
          alert("Please select both date and time");
          return;
        }
        body.newDate = rescheduleDate;
        body.newTime = rescheduleTime;
      }

      const response = await fetch(`/api/admin/bookings/${selectedBooking.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to update booking");
      }

      alert(data.message);
      setSelectedBooking(null);
      setBookingAction(null);
      setRescheduleDate("");
      setRescheduleTime("");
      fetchDashboardData();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to update booking");
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount / 100);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Confirmed": return "text-green-600 bg-green-50";
      case "Pending Payment": return "text-yellow-600 bg-yellow-50";
      case "Cancelled": return "text-red-600 bg-red-50";
      case "Completed": return "text-blue-600 bg-blue-50";
      default: return "text-gray-600 bg-gray-50";
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="spa-card p-8 max-w-md mx-auto text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Admin Access Required</h2>
          <p className="text-muted-foreground mb-6">Please log in as an administrator to access the dashboard.</p>
          <Link href="/login" className="btn-spa-primary inline-block px-6 py-3 rounded-xl font-medium">
            Log In as Admin
          </Link>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="spa-card p-8 max-w-md mx-auto text-center">
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded mb-6 text-left">
            {error}
          </div>
          <Link href="/login" className="btn-spa-primary inline-block px-6 py-3 rounded-xl font-medium">
            Log In
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <header className="mb-12 flex items-center justify-between">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground tracking-tight">
              Admin Dashboard
            </h1>
            <p className="text-lg text-muted-foreground mt-2">
              Welcome back, {user.name || "Admin"}
            </p>
          </div>
        </header>

        {/* Tab Navigation */}
        <div className="mb-8 border-b border-muted/30">
          <nav className="flex gap-1" aria-label="Admin sections">
            {["dashboard", "bookings", "services"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as typeof activeTab)}
                className={`px-6 py-3 rounded-t-xl font-medium transition-colors ${
                  activeTab === tab
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </nav>
        </div>

        {/* Dashboard Tab */}
        {activeTab === "dashboard" && stats && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="spa-card p-6">
                <div className="text-3xl font-bold text-primary">{stats.totalBookings}</div>
                <p className="text-muted-foreground mt-2">Total Bookings</p>
              </div>
              <div className="spa-card p-6">
                <div className="text-3xl font-bold text-secondary">{stats.todayBookings}</div>
                <p className="text-muted-foreground mt-2">Today&apos;s Bookings</p>
              </div>
              <div className="spa-card p-6">
                <div className="text-3xl font-bold text-yellow-600">{stats.pendingBookings}</div>
                <p className="text-muted-foreground mt-2">Pending</p>
              </div>
              <div className="spa-card p-6">
                <div className="text-3xl font-bold text-blue-600">{stats.confirmedBookings}</div>
                <p className="text-muted-foreground mt-2">Confirmed</p>
              </div>
              <div className="spa-card p-6">
                <div className="text-3xl font-bold text-red-600">{stats.cancelledBookings}</div>
                <p className="text-muted-foreground mt-2">Cancelled</p>
              </div>
              <div className="spa-card p-6">
                <div className="text-3xl font-bold text-green-600">{stats.completedBookings}</div>
                <p className="text-muted-foreground mt-2">Completed</p>
              </div>
              <div className="spa-card p-6">
                <div className="text-3xl font-bold text-purple-600">{stats.totalCustomers}</div>
                <p className="text-muted-foreground mt-2">Total Customers</p>
              </div>
              <div className="spa-card p-6">
                <div className="text-3xl font-bold text-primary">{formatCurrency(stats.totalRevenue)}</div>
                <p className="text-muted-foreground mt-2">Total Revenue</p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="spa-card p-6">
                <h3 className="text-lg font-bold text-foreground mb-4">Booking Status Overview</h3>
                <div className="space-y-3">
                  {[
                    { label: "Confirmed", count: stats.confirmedBookings, color: "bg-green-500" },
                    { label: "Pending", count: stats.pendingBookings, color: "bg-yellow-500" },
                    { label: "Cancelled", count: stats.cancelledBookings, color: "bg-red-500" },
                    { label: "Completed", count: stats.completedBookings, color: "bg-blue-500" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between">
                      <span className="text-muted-foreground">{item.label}</span>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-2 bg-muted/50 rounded-full overflow-hidden">
                          <div
                            className={`${item.color} h-full rounded-full transition-all`}
                            style={{ width: `${stats.totalBookings > 0 ? (item.count / stats.totalBookings) * 100 : 0}%` }}
                          />
                        </div>
                        <span className="font-medium w-12 text-right">{item.count}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="spa-card p-6">
                <h3 className="text-lg font-bold text-foreground mb-4">Service Overview</h3>
                <p className="text-muted-foreground mb-4">Total Active Services: {stats.totalServices}</p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-primary/10">
                    <div className="text-2xl font-bold text-primary">{services.length}</div>
                    <div className="text-sm text-muted-foreground">Services Listed</div>
                  </div>
                  <div className="p-4 rounded-xl bg-secondary/10">
                    <div className="text-2xl font-bold text-secondary">{services.reduce((acc, s) => acc + s._count.bookings, 0)}</div>
                    <div className="text-sm text-muted-foreground">Total Bookings</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Bookings Tab */}
        {activeTab === "bookings" && (
          <div className="spa-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">Booking Management</h2>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Search bookings..."
                  className="spa-input px-4 py-2 border border-muted/50 rounded-xl focus:border-primary focus:outline-none transition-colors w-64"
                  onChange={() => {
                    // Search functionality would be implemented with debounced API call
                  }}
                />
              </div>
            </div>

            {bookings.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No bookings found</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-muted/30">
                      <th className="text-left p-4 font-medium text-muted-foreground">Booking ID</th>
                      <th className="text-left p-4 font-medium text-muted-foreground">Customer</th>
                      <th className="text-left p-4 font-medium text-muted-foreground">Service</th>
                      <th className="text-left p-4 font-medium text-muted-foreground">Date & Time</th>
                      <th className="text-left p-4 font-medium text-muted-foreground">Status</th>
                      <th className="text-left p-4 font-medium text-muted-foreground">Payment</th>
                      <th className="text-left p-4 font-medium text-muted-foreground">Amount</th>
                      <th className="text-right p-4 font-medium text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((booking) => (
                      <tr key={booking.id} className="border-b border-muted/20 hover:bg-muted/30">
                        <td className="p-4 font-mono text-sm">{booking.bookingId}</td>
                        <td className="p-4">
                          <div className="font-medium">{booking.fullName}</div>
                          <div className="text-sm text-muted-foreground">{booking.email}</div>
                        </td>
                        <td className="p-4">
                          <div className="font-medium">{booking.service.name}</div>
                          <div className="text-sm text-muted-foreground">{booking.service.duration} min</div>
                        </td>
                        <td className="p-4">
                          <div>{formatDate(booking.appointmentDate)}</div>
                          <div className="text-sm text-muted-foreground">{booking.appointmentTime}</div>
                        </td>
                        <td className="p-4">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(booking.status)}`}>
                            {booking.status}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            booking.paymentStatus === "Paid" ? "text-green-600 bg-green-50" :
                            booking.paymentStatus === "Pending" ? "text-yellow-600 bg-yellow-50" :
                            "text-red-600 bg-red-50"
                          }`}>
                            {booking.paymentStatus}
                          </span>
                        </td>
                        <td className="p-4 font-medium">{formatCurrency(booking.service.price)}</td>
                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            {booking.status === "Pending Payment" && (
                              <button
                                onClick={() => handleBookingAction("confirm", booking)}
                                className="px-3 py-1.5 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors"
                              >
                                Confirm
                              </button>
                            )}
                            {booking.status !== "Cancelled" && booking.status !== "Completed" && (
                              <button
                                onClick={() => handleBookingAction("reschedule", booking)}
                                className="px-3 py-1.5 text-sm font-medium text-primary bg-primary/10 rounded-lg hover:bg-primary/20 transition-colors"
                              >
                                Reschedule
                              </button>
                            )}
                            {booking.status !== "Cancelled" && (
                              <button
                                onClick={() => handleBookingAction("cancel", booking)}
                                className="px-3 py-1.5 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
                              >
                                Cancel
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Pagination */}
            {totalBookingPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-6">
                <button
                  onClick={() => setBookingPage(p => Math.max(1, p - 1))}
                  disabled={bookingPage === 1}
                  className="px-4 py-2 border border-muted/50 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-muted/50"
                >
                  Previous
                </button>
                <span className="px-4 text-muted-foreground">
                  Page {bookingPage} of {totalBookingPages}
                </span>
                <button
                  onClick={() => setBookingPage(p => Math.min(totalBookingPages, p + 1))}
                  disabled={bookingPage === totalBookingPages}
                  className="px-4 py-2 border border-muted/50 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-muted/50"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        )}

        {/* Services Tab */}
        {activeTab === "services" && (
          <div className="space-y-6">
            {/* Add/Edit Service Form */}
            <div className="spa-card p-6">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                {editingService ? "Edit Service" : "Add New Service"}
              </h2>

              {serviceError && (
                <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded mb-6">
                  {serviceError}
                </div>
              )}
              {serviceSuccess && (
                <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded mb-6">
                  {serviceSuccess}
                </div>
              )}

              <form onSubmit={handleServiceSubmit} className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Service Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={serviceForm.name}
                    onChange={(e) => setServiceForm({ ...serviceForm, name: e.target.value })}
                    required
                    className="spa-input w-full rounded-xl px-4 py-3 border border-muted/50 focus:border-primary focus:outline-none transition-colors"
                    placeholder="Swedish Massage"
                  />
                </div>

                <div>
                  <label htmlFor="price" className="block text-sm font-medium text-foreground mb-2">
                    Price (₹) *
                  </label>
                  <input
                    type="number"
                    id="price"
                    value={serviceForm.price}
                    onChange={(e) => setServiceForm({ ...serviceForm, price: e.target.value })}
                    required
                    min="1"
                    step="1"
                    className="spa-input w-full rounded-xl px-4 py-3 border border-muted/50 focus:border-primary focus:outline-none transition-colors"
                    placeholder="2500"
                  />
                </div>

                <div>
                  <label htmlFor="duration" className="block text-sm font-medium text-foreground mb-2">
                    Duration (minutes) *
                  </label>
                  <input
                    type="number"
                    id="duration"
                    value={serviceForm.duration}
                    onChange={(e) => setServiceForm({ ...serviceForm, duration: e.target.value })}
                    required
                    min="1"
                    className="spa-input w-full rounded-xl px-4 py-3 border border-muted/50 focus:border-primary focus:outline-none transition-colors"
                    placeholder="60"
                  />
                </div>

                <div>
                  <label htmlFor="imageUrl" className="block text-sm font-medium text-foreground mb-2">
                    Image URL
                  </label>
                  <input
                    type="url"
                    id="imageUrl"
                    value={serviceForm.imageUrl}
                    onChange={(e) => setServiceForm({ ...serviceForm, imageUrl: e.target.value })}
                    className="spa-input w-full rounded-xl px-4 py-3 border border-muted/50 focus:border-primary focus:outline-none transition-colors"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="description" className="block text-sm font-medium text-foreground mb-2">
                    Description
                  </label>
                  <textarea
                    id="description"
                    value={serviceForm.description}
                    onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                    rows={4}
                    className="spa-input w-full rounded-xl px-4 py-3 border border-muted/50 focus:border-primary focus:outline-none transition-colors"
                    placeholder="Describe the service..."
                  />
                </div>

                <div className="md:col-span-2 flex items-center">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={serviceForm.isActive}
                      onChange={(e) => setServiceForm({ ...serviceForm, isActive: e.target.checked })}
                      className="w-4 h-4 text-primary border-muted/50 rounded focus:ring-primary"
                    />
                    <span className="text-sm text-foreground">Active (visible to customers)</span>
                  </label>
                </div>

                <div className="md:col-span-2 flex gap-4">
                  <button
                    type="submit"
                    disabled={serviceLoading}
                    className="btn-spa-primary px-6 py-3 rounded-xl font-medium transition-colors disabled:opacity-50"
                  >
                    {serviceLoading ? "Saving..." : editingService ? "Update Service" : "Add Service"}
                  </button>
                  {editingService && (
                    <button
                      type="button"
                      onClick={resetServiceForm}
                      className="btn-spa-secondary px-6 py-3 rounded-xl font-medium transition-colors"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Services List */}
            <div className="spa-card p-6">
              <h2 className="text-2xl font-bold text-foreground mb-6">Existing Services</h2>

              {services.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">No services found. Add your first service above.</p>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {services.map((service) => (
                    <div key={service.id} className="spa-card p-4 border border-muted/30 rounded-xl">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-medium text-foreground">{service.name}</h3>
                          <p className="text-sm text-primary font-medium">{formatCurrency(service.price)}</p>
                        </div>
                        {service.imageUrl && (
                          <img
                            src={service.imageUrl}
                            alt={service.name}
                            className="w-16 h-16 rounded-lg object-cover"
                          />
                        )}
                      </div>
                      {service.description && (
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{service.description}</p>
                      )}
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">{service.duration} min</span>
                        <span className={`${service.isActive ? "text-green-600" : "text-red-600"} font-medium`}>
                          {service.isActive ? "Active" : "Inactive"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-muted/30">
                        <span className="text-xs text-muted-foreground">
                          {service._count.bookings} bookings • {service._count.bookingSlots} slots
                        </span>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEditService(service)}
                            className="px-3 py-1.5 text-sm text-primary bg-primary/10 rounded-lg hover:bg-primary/20 transition-colors"
                          >
                            Edit
                          </button>
                          {service._count.bookings === 0 && (
                            <button
                              onClick={() => handleDeleteService(service.id)}
                              className="px-3 py-1.5 text-sm text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
                            >
                              Delete
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Pagination */}
              {totalServicePages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-6">
                  <button
                    onClick={() => setServicePage(p => Math.max(1, p - 1))}
                    disabled={servicePage === 1}
                    className="px-4 py-2 border border-muted/50 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-muted/50"
                  >
                    Previous
                  </button>
                  <span className="px-4 text-muted-foreground">
                    Page {servicePage} of {totalServicePages}
                  </span>
                  <button
                    onClick={() => setServicePage(p => Math.min(totalServicePages, p + 1))}
                    disabled={servicePage === totalServicePages}
                    className="px-4 py-2 border border-muted/50 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-muted/50"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Booking Action Modal */}
        {selectedBooking && bookingAction && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="spa-card max-w-md w-full p-6 rounded-2xl">
              <h3 className="text-xl font-bold text-foreground mb-4">
                {bookingAction === "confirm" ? "Confirm Booking" : bookingAction === "cancel" ? "Cancel Booking" : "Reschedule Booking"}
              </h3>
              <p className="text-muted-foreground mb-6">
                {bookingAction === "confirm"
                  ? `Are you sure you want to confirm booking ${selectedBooking.bookingId}?`
                  : bookingAction === "cancel"
                  ? `Are you sure you want to cancel booking ${selectedBooking.bookingId}? This will release the time slot.`
                  : `Reschedule booking ${selectedBooking.bookingId} to a new date and time.`}
              </p>

              {bookingAction === "reschedule" && (
                <div className="space-y-4 mb-6">
                  <div>
                    <label htmlFor="rescheduleDate" className="block text-sm font-medium text-foreground mb-2">
                      New Date
                    </label>
                    <input
                      type="date"
                      id="rescheduleDate"
                      value={rescheduleDate}
                      onChange={(e) => setRescheduleDate(e.target.value)}
                      min={new Date().toISOString().split("T")[0]}
                      className="spa-input w-full rounded-xl px-4 py-3 border border-muted/50 focus:border-primary focus:outline-none transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="rescheduleTime" className="block text-sm font-medium text-foreground mb-2">
                      New Time
                    </label>
                    <input
                      type="time"
                      id="rescheduleTime"
                      value={rescheduleTime}
                      onChange={(e) => setRescheduleTime(e.target.value)}
                      className="spa-input w-full rounded-xl px-4 py-3 border border-muted/50 focus:border-primary focus:outline-none transition-colors"
                      required
                    />
                  </div>
                </div>
              )}

              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => {
                    setSelectedBooking(null);
                    setBookingAction(null);
                    setRescheduleDate("");
                    setRescheduleTime("");
                  }}
                  className="btn-spa-secondary px-6 py-2 rounded-xl font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={executeBookingAction}
                  className={`px-6 py-2 rounded-xl font-medium ${
                    bookingAction === "cancel"
                      ? "bg-red-600 text-white hover:bg-red-700"
                      : bookingAction === "confirm"
                      ? "bg-green-600 text-white hover:bg-green-700"
                      : "btn-spa-primary"
                  }`}
                >
                  {bookingAction.charAt(0).toUpperCase() + bookingAction.slice(1)}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}