import { format } from "date-fns";
import type { OrderResponse } from "@/lib/api";

const STATUS_STYLES: Record<string, string> = {
  Received:       "bg-amber-50 text-amber-700 border border-amber-200",
  Preparing:      "bg-[var(--navy-pale)] text-[var(--navy)] border border-[var(--navy-light)]",
  OutForDelivery: "bg-violet-50 text-violet-700 border border-violet-200",
  Delivered:      "bg-emerald-50 text-emerald-700 border border-emerald-200",
};

export default function OrderCard({ order }: { order: OrderResponse }) {
  const st = STATUS_STYLES[order.status] ?? "bg-[var(--bg-alt)] text-[var(--text-2)] border border-[var(--border)]";
  return (
    <div
      className="bg-white border border-[var(--border)] p-5"
      style={{ borderRadius: "var(--radius-lg)" }}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <p className="font-semibold text-[var(--text-1)] text-sm">Order #{order.id.slice(0, 8).toUpperCase()}</p>
          <p className="text-xs text-[var(--text-2)] mt-0.5">{format(new Date(order.createdAt), "MMM d, h:mm a")}</p>
        </div>
        <span className={`shrink-0 text-xs font-medium px-2.5 py-1 ${st}`} style={{ borderRadius: "var(--radius-sm)" }}>
          {order.status}
        </span>
      </div>
      <ul className="space-y-1 mb-3">
        {order.items.map((item, i) => (
          <li key={i} className="flex justify-between text-sm">
            <span className="text-[var(--text-1)]">{item.quantity}× {item.menuItemName}</span>
            <span className="text-[var(--text-2)]">${item.subtotal.toFixed(2)}</span>
          </li>
        ))}
      </ul>
      <div className="flex justify-between pt-2 border-t border-[var(--border-soft)]">
        <span className="text-sm text-[var(--text-2)]">Total</span>
        <span className="font-semibold text-[var(--gold)]">${order.totalPrice.toFixed(2)}</span>
      </div>
    </div>
  );
}
