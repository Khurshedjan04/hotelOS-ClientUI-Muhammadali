"use client";
import { useState } from "react";
import { format } from "date-fns";
import { bookingsApi } from "@/lib/api";
import type { BookingResponse } from "@/lib/api";
import { useBookingStore } from "@/store/bookingStore";
import PaymentModal from "./PaymentModal";
import toast from "react-hot-toast";
import CountdownTimer from "./CountdownTimer";

const STATUS_STYLES: Record<string, string> = {
  PendingPayment: "bg-amber-50 text-amber-700 border border-amber-200",
  Confirmed:      "bg-[var(--navy-pale)] text-[var(--navy)] border border-[var(--navy-light)]",
  Active:         "bg-emerald-50 text-emerald-700 border border-emerald-200",
  Cancelled:      "bg-[var(--bg-alt)] text-[var(--text-3)] border border-[var(--border)]",
  TimedOut:       "bg-red-50 text-red-600 border border-red-200",
  Completed:      "bg-[var(--bg-alt)] text-[var(--text-2)] border border-[var(--border)]",
};

export default function BookingCard({ booking }: { booking: BookingResponse }) {
  const upsert    = useBookingStore((s) => s.upsert);
  const updateSt  = useBookingStore((s) => s.updateStatus);
  const [showPay,     setShowPay]     = useState(false);
  const [cancelling,  setCancelling]  = useState(false);

  const nights = Math.max(1, Math.round(
    (new Date(booking.checkOut).getTime() - new Date(booking.checkIn).getTime()) / 86_400_000
  ));

  const cancelPenaltyMessage = () => {
    if (booking.status === "PendingPayment") return "Your reservation will be released. No charge.";
    const hoursUntilCheckIn = (new Date(booking.checkIn).getTime() - Date.now()) / 3_600_000;
    if (hoursUntilCheckIn > 48) return "You will receive a full refund.";
    if (hoursUntilCheckIn > 24) return "A standard cancellation fee applies — partial refund only.";
    return "No refund — check-in is less than 24 hours away.";
  };

  const handleCancel = async () => {
    if (!confirm(`Cancel this booking?\n\n${cancelPenaltyMessage()}`)) return;
    setCancelling(true);
    try {
      const updated = await bookingsApi.cancel(booking.id);
      upsert(updated);
      const penaltyLabel =
        updated.penaltyType === "FullRefund"      ? "Full refund will be issued." :
        updated.penaltyType === "StandardPenalty" ? "Partial refund will be processed." :
        updated.penaltyType === "NoRefund"        ? "No refund applies." : "";
      toast.success(`Booking cancelled. ${penaltyLabel}`);
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Cancel failed");
    } finally { setCancelling(false); }
  };

  const st = STATUS_STYLES[booking.status] ?? "bg-[var(--bg-alt)] text-[var(--text-3)] border border-[var(--border)]";

  const penaltyBadge = booking.status === "Cancelled" ? (
    booking.penaltyType === "FullRefund"      ? <span className="text-xs text-emerald-600 bg-emerald-50 px-2 py-0.5 border border-emerald-200" style={{ borderRadius: "var(--radius-sm)" }}>Refund issued</span> :
    booking.penaltyType === "StandardPenalty" ? <span className="text-xs text-amber-600 bg-amber-50 px-2 py-0.5 border border-amber-200" style={{ borderRadius: "var(--radius-sm)" }}>Partial refund</span> :
    booking.penaltyType === "NoRefund"        ? <span className="text-xs text-red-600 bg-red-50 px-2 py-0.5 border border-red-200" style={{ borderRadius: "var(--radius-sm)" }}>No refund</span> : null
  ) : null;

  return (
    <>
      <div
        className="bg-white border border-[var(--border)] p-5 hover:border-[var(--navy)] hover:shadow-sm transition-all"
        style={{ borderRadius: "var(--radius-lg)" }}
      >
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <p className="font-semibold text-[var(--text-1)]">Room {booking.roomNumber}</p>
            <p className="text-sm text-[var(--text-2)] mt-0.5">
              {format(new Date(booking.checkIn), "MMM d")} — {format(new Date(booking.checkOut), "MMM d, yyyy")}
              {" "}· {nights} night{nights !== 1 ? "s" : ""}
            </p>
            {penaltyBadge && <div className="mt-1.5">{penaltyBadge}</div>}
          </div>
          <span className={`shrink-0 text-xs font-medium px-2.5 py-1 ${st}`} style={{ borderRadius: "var(--radius-sm)" }}>
            {booking.status}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <p className="font-bold text-[var(--gold)]">${booking.totalPrice.toFixed(2)}</p>
          <div className="flex items-center gap-2">
            {booking.status === "PendingPayment" && (
              <>
                <span className="text-xs text-[var(--text-3)]">
                  Expires: <CountdownTimer expiresAt={booking.expiresAt} onExpired={() => updateSt(booking.id, "TimedOut")} />
                </span>
                <button
                  onClick={() => setShowPay(true)}
                  className="px-3 py-1.5 text-xs bg-[var(--navy)] hover:bg-[var(--navy-dark)] text-white font-medium transition-colors"
                  style={{ borderRadius: "var(--radius-sm)" }}
                >
                  Pay Now
                </button>
              </>
            )}
            {["PendingPayment", "Confirmed"].includes(booking.status) && (
              <button
                onClick={handleCancel} disabled={cancelling}
                className="px-3 py-1.5 text-xs border border-[var(--border)] hover:border-red-300 hover:text-red-600 text-[var(--text-2)] transition-colors disabled:opacity-50"
                style={{ borderRadius: "var(--radius-sm)" }}
              >
                {cancelling ? "…" : "Cancel"}
              </button>
            )}
            {booking.status === "Active" && (
              <span className="text-xs text-emerald-700 font-medium bg-emerald-50 px-2.5 py-1 border border-emerald-200" style={{ borderRadius: "var(--radius-sm)" }}>
                Checked in
              </span>
            )}
          </div>
        </div>
      </div>

      {showPay && (
        <PaymentModal booking={booking} onClose={() => setShowPay(false)} onPaid={() => setShowPay(false)} />
      )}
    </>
  );
}
