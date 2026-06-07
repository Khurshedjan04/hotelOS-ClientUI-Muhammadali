"use client";
import { useEffect } from "react";
import Link from "next/link";
import { useAuthStore } from "@/store/authStore";
import { useBookingStore } from "@/store/bookingStore";
import BookingCard from "@/components/BookingCard";

export default function DashboardPage() {
  const user   = useAuthStore((s) => s.user)!;
  const { bookings, loading, fetchMyBookings } = useBookingStore();

  useEffect(() => { fetchMyBookings(user.id); }, [user.id, fetchMyBookings]);

  const active    = bookings.filter((b) => b.status === "Active");
  const pending   = bookings.filter((b) => b.status === "PendingPayment");
  const confirmed = bookings.filter((b) => b.status === "Confirmed");
  const upcoming  = [...pending, ...confirmed].sort(
    (a, b) => new Date(a.checkIn).getTime() - new Date(b.checkIn).getTime()
  );

  const displayName = user.email.split("@")[0];

  return (
    <div>
      {/* Greeting */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-[var(--text-1)]"
          style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
          Welcome back, <span className="text-[var(--navy)]">{displayName}</span>
        </h1>
        <p className="text-[var(--text-2)] text-sm mt-1">Here's your current stay status.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Active Stay",  value: active.length,    accent: "var(--navy)" },
          { label: "Upcoming",     value: upcoming.length,  accent: "var(--gold)" },
          { label: "Payment Due",  value: pending.length,   accent: "#dc2626" },
          { label: "Total Stays",  value: bookings.filter((b) => b.status === "Completed").length, accent: "var(--text-3)" },
        ].map((s) => (
          <div
            key={s.label}
            className="bg-white border border-[var(--border)] p-5"
            style={{ borderRadius: "var(--radius-lg)" }}
          >
            <p className="text-2xl font-bold" style={{ color: s.accent }}>{s.value}</p>
            <p className="text-xs text-[var(--text-2)] mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Active stay banner */}
      {active.length > 0 && (
        <div
          className="border border-emerald-200 p-5 mb-6 flex items-center justify-between"
          style={{ background: "#f0fdf4", borderRadius: "var(--radius-lg)" }}
        >
          <div>
            <p className="font-semibold text-emerald-900">You're currently checked in</p>
            <p className="text-sm text-emerald-700 mt-0.5">
              Room {active[0].roomNumber} · checking out {new Date(active[0].checkOut).toLocaleDateString()}
            </p>
          </div>
          <Link
            href="/dashboard/orders"
            className="px-4 py-2 text-white text-sm font-medium transition-colors"
            style={{ background: "var(--navy)", borderRadius: "var(--radius-md)" }}
          >
            Order Room Service
          </Link>
        </div>
      )}

      {/* Payment-pending */}
      {pending.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <h2 className="font-semibold text-[var(--text-1)]">Awaiting Payment</h2>
            <span
              className="text-xs bg-red-50 text-red-600 border border-red-200 px-2 py-0.5"
              style={{ borderRadius: "var(--radius-sm)" }}
            >
              {pending.length}
            </span>
          </div>
          <div className="space-y-3">
            {pending.map((b) => <BookingCard key={b.id} booking={b} />)}
          </div>
        </div>
      )}

      {/* Confirmed upcoming */}
      {confirmed.length > 0 && (
        <div className="mb-6">
          <h2 className="font-semibold text-[var(--text-1)] mb-3">Confirmed Upcoming</h2>
          <div className="space-y-3">
            {confirmed.map((b) => <BookingCard key={b.id} booking={b} />)}
          </div>
        </div>
      )}

      {/* Loading / empty */}
      {loading ? (
        <div className="space-y-3">
          {[1, 2].map((i) => (
            <div
              key={i}
              className="bg-white border border-[var(--border)] p-5 animate-pulse"
              style={{ borderRadius: "var(--radius-lg)" }}
            >
              <div className="h-4 bg-[var(--bg-alt)] rounded w-1/3 mb-2" />
              <div className="h-3 bg-[var(--bg-alt)] rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : !loading && active.length === 0 && upcoming.length === 0 && (
        <div
          className="text-center py-16 bg-white border border-[var(--border)]"
          style={{ borderRadius: "var(--radius-lg)" }}
        >
          <p className="text-[var(--text-3)] mb-3">No active or upcoming bookings</p>
          <Link href="/" className="text-sm text-[var(--navy)] hover:underline font-medium">
            Browse available rooms →
          </Link>
        </div>
      )}
    </div>
  );
}
