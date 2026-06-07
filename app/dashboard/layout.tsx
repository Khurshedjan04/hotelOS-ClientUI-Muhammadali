"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { useEffect } from "react";
import Navbar from "@/components/Navbar";

const NAV = [
  { href: "/dashboard",          label: "Overview",     icon: "⊡" },
  { href: "/dashboard/bookings", label: "My Bookings",  icon: "📋" },
  { href: "/dashboard/orders",   label: "Room Service", icon: "🍽️" },
  { href: "/dashboard/profile",  label: "Profile",      icon: "👤" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuthStore();
  const pathname = usePathname();
  const router   = useRouter();

  useEffect(() => {
    if (!isLoading && !user) router.push("/auth/login");
  }, [user, isLoading, router]);

  if (isLoading || !user) return null;

  return (
    <div className="flex flex-col min-h-screen" style={{ background: "var(--bg)" }}>
      <Navbar />
      <div className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 pb-10 pt-[88px]">

        {/* Sub-navigation */}
        <nav
          className="flex gap-0.5 mb-8 bg-white border border-[var(--border)] p-1"
          style={{ borderRadius: "var(--radius-md)" }}
        >
          {NAV.map((n) => {
            const active = pathname === n.href;
            return (
              <Link
                key={n.href}
                href={n.href}
                className={`flex-1 sm:flex-none px-4 py-2 text-sm font-medium transition-all text-center sm:text-left flex items-center justify-center sm:justify-start gap-2 ${
                  active
                    ? "bg-[var(--navy)] text-white"
                    : "text-[var(--text-2)] hover:text-[var(--navy)] hover:bg-[var(--navy-pale)]"
                }`}
                style={{ borderRadius: "var(--radius-sm)" }}
              >
                <span className="hidden sm:inline text-base">{n.icon}</span>
                {n.label}
              </Link>
            );
          })}
        </nav>

        {children}
      </div>
    </div>
  );
}
