"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import { authApi } from "@/lib/api";
import { useAuthStore } from "@/store/authStore";

export default function RegisterPage() {
  const router  = useRouter();
  const setUser = useAuthStore((s) => s.setUser);
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "", password: "", confirm: "",
  });
  const [loading, setLoading] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirm)  { toast.error("Passwords do not match"); return; }
    if (form.password.length < 6)        { toast.error("Password must be at least 6 characters"); return; }
    setLoading(true);
    try {
      await authApi.register({
        firstName: form.firstName, lastName: form.lastName,
        email: form.email, phone: form.phone, password: form.password,
      });
      const user = await authApi.login(form.email, form.password);
      setUser(user);
      toast.success("Welcome to GrandStay!");
      router.push("/dashboard");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Registration failed");
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div
        className="hidden lg:flex lg:w-5/12 flex-col justify-between p-12 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0f2247 0%, #1e3c72 50%, #2d5499 100%)" }}
      >
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
        <div className="relative flex items-center gap-3">
          <div
            className="w-9 h-9 flex items-center justify-center"
            style={{ background: "var(--gold)", borderRadius: "var(--radius-sm)" }}
          >
            <span className="text-white font-bold text-base" style={{ fontFamily: "Georgia, serif" }}>G</span>
          </div>
          <div>
            <p className="text-white font-bold text-lg" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>GrandStay</p>
            <p className="text-white/40 text-[9px] tracking-[0.2em] uppercase">Hotel & Suites</p>
          </div>
        </div>

        <div className="relative">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-[var(--gold-mid)]" />
            <span className="text-[var(--gold-mid)] text-xs tracking-[0.2em] uppercase font-semibold">New Guest</span>
          </div>
          <h1
            className="text-white text-3xl font-light leading-snug mb-4"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            Begin your
            <br />
            <em className="not-italic" style={{ color: "var(--gold-mid)" }}>GrandStay journey.</em>
          </h1>
          <p className="text-white/45 max-w-xs text-sm leading-relaxed">
            Create a free guest account to book rooms, track your stays, and unlock exclusive member benefits.
          </p>
          <div className="mt-8 space-y-3">
            {[
              "Instant booking confirmations",
              "Early check-in requests",
              "Exclusive member rates",
              "Concierge messaging",
            ].map((b) => (
              <div key={b} className="flex items-center gap-3 text-sm text-white/60">
                <div
                  className="w-5 h-5 flex items-center justify-center shrink-0"
                  style={{ background: "rgba(184,134,45,0.3)", borderRadius: "var(--radius-sm)" }}
                >
                  <svg className="w-3 h-3 text-[var(--gold-mid)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                {b}
              </div>
            ))}
          </div>
        </div>

        <p className="relative text-white/25 text-xs">No credit card required to create an account</p>
      </div>

      {/* Right: form */}
      <div className="flex-1 flex items-center justify-center p-6" style={{ background: "var(--bg)" }}>
        <div className="w-full max-w-md">
          <div className="mb-8">
            <h2
              className="text-2xl font-semibold mb-1 text-[var(--text-1)]"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Create your guest account
            </h2>
            <p className="text-[var(--text-2)] text-sm">Join GrandStay in under 2 minutes.</p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-4 bg-white border border-[var(--border)] p-6 shadow-sm"
            style={{ borderRadius: "var(--radius-lg)" }}
          >
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label>First Name</label>
                <input value={form.firstName} onChange={set("firstName")} placeholder="Jane" required />
              </div>
              <div>
                <label>Last Name</label>
                <input value={form.lastName} onChange={set("lastName")} placeholder="Smith" required />
              </div>
            </div>
            <div>
              <label>Email</label>
              <input type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" required />
            </div>
            <div>
              <label>Phone</label>
              <input type="tel" value={form.phone} onChange={set("phone")} placeholder="+1 555 0100" required />
            </div>
            <div>
              <label>Password</label>
              <input type="password" value={form.password} onChange={set("password")} placeholder="Min. 6 characters" required />
            </div>
            <div>
              <label>Confirm Password</label>
              <input type="password" value={form.confirm} onChange={set("confirm")} placeholder="Repeat password" required />
            </div>
            <button type="submit" disabled={loading} className="btn btn-primary w-full !py-3">
              {loading ? <><Spin /> Creating account…</> : "Create Account"}
            </button>
          </form>

          <p className="text-center text-sm mt-5 text-[var(--text-2)]">
            Already a member?{" "}
            <Link href="/auth/login" className="text-[var(--navy)] font-medium hover:underline">Sign in</Link>
          </p>
          <p className="text-center text-xs mt-2">
            <Link href="/" className="text-[var(--text-3)] hover:underline">← Back to website</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function Spin() {
  return <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />;
}
