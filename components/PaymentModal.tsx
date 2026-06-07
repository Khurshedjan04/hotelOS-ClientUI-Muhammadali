"use client";
import { useState, useEffect } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { paymentsApi, bookingsApi } from "@/lib/api";
import type { BookingResponse, PaymentResponse } from "@/lib/api";
import { useBookingStore } from "@/store/bookingStore";
import toast from "react-hot-toast";
import CountdownTimer from "./CountdownTimer";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_KEY ?? "");

interface Props {
  booking: BookingResponse;
  onClose: () => void;
  onPaid:  () => void;
}

function StripeCardForm({ booking, payment, onPaid }: { booking: BookingResponse; payment: PaymentResponse; onPaid: () => void }) {
  const stripe       = useStripe();
  const elements     = useElements();
  const updateStatus = useBookingStore((s) => s.updateStatus);
  const [paying, setPaying] = useState(false);

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements || !payment.clientSecret) return;
    setPaying(true);
    try {
      const card = elements.getElement(CardElement);
      if (!card) return;
      const { error, paymentIntent } = await stripe.confirmCardPayment(payment.clientSecret, {
        payment_method: { card },
      });
      if (error) {
        toast.error(error.message ?? "Payment failed. Please try again.");
      } else if (paymentIntent?.status === "succeeded") {
        try { await bookingsApi.confirm(booking.id); } catch { /* 409 = already confirmed */ }
        updateStatus(booking.id, "Confirmed");
        toast.success("Payment successful! Booking confirmed.");
        onPaid();
      }
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Payment failed");
    } finally { setPaying(false); }
  };

  return (
    <form onSubmit={handlePay} className="px-6 py-5 space-y-4">
      <div>
        <label className="block text-xs font-semibold text-[var(--text-2)] uppercase tracking-widest mb-1.5">
          Card Details
        </label>
        <div
          className="border border-[var(--border)] p-3.5 bg-white focus-within:border-[var(--navy)] focus-within:ring-2 focus-within:ring-[var(--navy-light)] transition-all"
          style={{ borderRadius: "var(--radius-md)" }}
        >
          <CardElement options={{
            style: {
              base: {
                fontSize: "15px", color: "#111827",
                fontFamily: "system-ui, -apple-system, sans-serif",
                "::placeholder": { color: "#9ca3af" },
              },
              invalid: { color: "#dc2626" },
            },
          }} />
        </div>
      </div>
      <SecureBadge />
      <button
        type="submit" disabled={paying || !stripe}
        className="w-full py-3 bg-[var(--navy)] hover:bg-[var(--navy-dark)] disabled:opacity-60 text-white font-semibold transition-colors flex items-center justify-center gap-2 text-sm"
        style={{ borderRadius: "var(--radius-md)" }}
      >
        {paying ? <><Spin /> Processing…</> : `Pay $${booking.totalPrice.toFixed(2)}`}
      </button>
    </form>
  );
}

function PaymentUnavailable() {
  return (
    <div className="px-6 py-8 text-center space-y-3">
      <div className="w-12 h-12 flex items-center justify-center mx-auto" style={{ background: "var(--bg-alt)", borderRadius: "var(--radius-md)" }}>
        <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
        </svg>
      </div>
      <p className="font-semibold text-[var(--text-1)]">Payment not available</p>
      <p className="text-sm text-[var(--text-2)]">Stripe is not configured. Contact support to complete your booking.</p>
    </div>
  );
}

export default function PaymentModal({ booking, onClose, onPaid }: Props) {
  const [payment,     setPayment]     = useState<PaymentResponse | null>(null);
  const [initLoading, setInitLoading] = useState(true);

  const nights = Math.round(
    (new Date(booking.checkOut).getTime() - new Date(booking.checkIn).getTime()) / 86_400_000
  );

  useEffect(() => {
    const init = async () => {
      try {
        const existing = await paymentsApi.getByBooking(booking.id).catch(() => null);
        if (existing?.clientSecret && existing.status === "Pending") { setPayment(existing); return; }
        const p = await paymentsApi.initiate(booking.id, booking.totalPrice);
        setPayment(p);
      } catch (e: unknown) {
        toast.error(e instanceof Error ? e.message : "Could not initialise payment");
      } finally { setInitLoading(false); }
    };
    init();
  }, [booking.id, booking.totalPrice]);

  const formContent = initLoading ? (
    <div className="px-6 py-10 flex justify-center">
      <div className="animate-spin w-7 h-7 border-2 border-[var(--navy)] border-t-transparent rounded-full" />
    </div>
  ) : payment?.clientSecret ? (
    <Elements stripe={stripePromise}>
      <StripeCardForm booking={booking} payment={payment} onPaid={onPaid} />
    </Elements>
  ) : (
    <PaymentUnavailable />
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[var(--navy-dark)]/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white shadow-2xl w-full max-w-md overflow-hidden" style={{ borderRadius: "var(--radius-lg)" }}>

        {/* Header */}
        <div className="px-6 py-5 border-b border-[var(--border)]">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-[var(--text-1)] text-lg">Complete Payment</h2>
            <button onClick={onClose} className="text-[var(--text-3)] hover:text-[var(--text-1)] transition-colors">
              <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"/>
              </svg>
            </button>
          </div>
          {booking.status === "PendingPayment" && (
            <p className="text-sm text-[var(--text-2)] mt-1">
              Reservation held for{" "}
              <CountdownTimer expiresAt={booking.expiresAt} onExpired={onClose} />
              {" "}— complete payment to confirm.
            </p>
          )}
        </div>

        {/* Booking summary */}
        <div className="px-6 py-4 border-b border-[var(--border)]" style={{ background: "var(--navy-pale)" }}>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-[var(--text-2)]">Room {booking.roomNumber}</span>
            <span className="text-[var(--text-1)] font-medium">{nights} night{nights !== 1 ? "s" : ""}</span>
          </div>
          <p className="text-[var(--text-2)] text-sm mb-1">
            {new Date(booking.checkIn).toLocaleDateString()} → {new Date(booking.checkOut).toLocaleDateString()}
          </p>
          <div className="flex justify-between font-bold mt-2 pt-2 border-t border-[var(--navy-light)]">
            <span className="text-[var(--text-1)]">Total</span>
            <span className="text-[var(--navy)] text-lg">${booking.totalPrice.toFixed(2)}</span>
          </div>
        </div>

        {formContent}
      </div>
    </div>
  );
}

function Spin() {
  return <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />;
}

function SecureBadge() {
  return (
    <p className="text-xs text-[var(--text-3)] flex items-center gap-1.5">
      <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd"/>
      </svg>
      Payments processed securely via Stripe
    </p>
  );
}
