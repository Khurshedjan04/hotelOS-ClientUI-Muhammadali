"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";

const NAV_LINKS = [
  { href: "/rooms",   label: "Rooms & Suites" },
  { href: "/about",   label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname  = usePathname();
  const router    = useRouter();
  const user      = useAuthStore((s) => s.user);
  const clearUser = useAuthStore((s) => s.clearUser);
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    if (!isHome) { setScrolled(true); return; }
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  const logout = () => { clearUser(); router.push("/"); };

  const isDark = !scrolled && isHome;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isDark
          ? "bg-transparent"
          : "bg-white/97 backdrop-blur-md border-b border-[var(--border)] shadow-[0_1px_0_var(--border)]"
      }`}
    >
      <div className="container mx-auto max-w-[1200px] px-6">
        <div className="flex h-[72px] items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <div
              className="w-8 h-8 flex items-center justify-center"
              style={{
                background: isDark ? "rgba(255,255,255,0.15)" : "var(--navy)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              <span className="text-white font-bold text-base" style={{ fontFamily: "Georgia, serif" }}>G</span>
            </div>
            <div className="leading-none">
              <span
                className={`font-bold tracking-tight text-[17px] ${isDark ? "text-white" : "text-[var(--navy)]"}`}
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                GrandStay
              </span>
              <p className={`text-[9px] tracking-[0.2em] uppercase mt-px ${isDark ? "text-white/50" : "text-[var(--text-3)]"}`}>
                Hotel & Suites
              </p>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-5">
            {NAV_LINKS.map((l) => {
              const active = pathname.startsWith(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`text-sm font-medium transition-all pb-0.5 border-b-2 ${
                    active
                      ? isDark
                        ? "text-white border-white/60"
                        : "text-[var(--navy)] border-[var(--navy)]"
                      : isDark
                        ? "text-white/65 border-transparent hover:text-white hover:border-white/30"
                        : "text-[var(--text-2)] border-transparent hover:text-[var(--navy)] hover:border-[var(--navy)]"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  className={`text-sm font-medium transition-colors ${
                    isDark ? "text-white/70 hover:text-white" : "text-[var(--text-2)] hover:text-[var(--navy)]"
                  }`}
                >
                  My Account
                </Link>
                <button
                  onClick={logout}
                  className={`text-sm transition-colors ${
                    isDark ? "text-white/50 hover:text-red-300" : "text-[var(--text-3)] hover:text-red-500"
                  }`}
                >
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  className={`text-sm font-medium transition-colors ${
                    isDark ? "text-white/70 hover:text-white" : "text-[var(--text-2)] hover:text-[var(--navy)]"
                  }`}
                >
                  Sign in
                </Link>
                <Link href="/rooms" className="btn btn-primary text-sm !py-2 !px-5">
                  Book Now
                </Link>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 flex flex-col gap-[5px]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {[
              menuOpen ? "rotate-45 translate-y-[7px]" : "",
              menuOpen ? "opacity-0" : "",
              menuOpen ? "-rotate-45 -translate-y-[7px]" : "",
            ].map((cls, i) => (
              <span
                key={i}
                className={`w-5 h-0.5 transition-all ${isDark ? "bg-white" : "bg-[var(--text-1)]"} ${cls}`}
              />
            ))}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-b border-[var(--border)] px-6 pb-6 pt-2 shadow-lg">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 text-[var(--text-1)] font-medium border-b border-[var(--border-soft)] last:border-0 hover:text-[var(--navy)] transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <div className="flex gap-3 mt-4">
            {user ? (
              <>
                <Link href="/dashboard" onClick={() => setMenuOpen(false)} className="btn btn-outline text-sm flex-1">
                  My Account
                </Link>
                <button onClick={logout} className="btn btn-ghost text-sm flex-1">Sign out</button>
              </>
            ) : (
              <>
                <Link href="/auth/login" onClick={() => setMenuOpen(false)} className="btn btn-outline text-sm flex-1">
                  Sign in
                </Link>
                <Link href="/rooms" onClick={() => setMenuOpen(false)} className="btn btn-primary text-sm flex-1">
                  Book Now
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
