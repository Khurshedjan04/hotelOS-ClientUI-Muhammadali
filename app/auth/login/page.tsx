"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import { authApi } from "@/lib/api";
import { useAuthStore } from "@/store/authStore";

export default function LoginPage() {
  const router   = useRouter();
  const setUser  = useAuthStore((s) => s.setUser);
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [loading,  setLoading]  = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await authApi.login(email, password);
      if (user.role !== "Client") {
        toast.error("This portal is for guests only.");
        return;
      }
      setUser(user);
      toast.success("Welcome back!");
      router.push("/dashboard");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Invalid email or password");
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div
        className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 relative overflow-hidden"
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
        {/* Logo */}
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

        {/* Hero text */}
        <div className="relative">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-[var(--gold-mid)]" />
            <span className="text-[var(--gold-mid)] text-xs tracking-[0.2em] uppercase font-semibold">Guest Portal</span>
          </div>
          <h1
            className="text-white text-4xl font-light leading-snug mb-4"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            Welcome back to
            <br />
            <em className="not-italic" style={{ color: "var(--gold-mid)" }}>GrandStay.</em>
          </h1>
          <p className="text-white/45 max-w-xs text-sm leading-relaxed font-light">
            Manage reservations, order room service, and access exclusive guest benefits.
          </p>
        </div>

        {/* Tags */}
        <div className="relative flex flex-wrap gap-2">
          {["Reservations", "Room Service", "Dining", "Concierge"].map((t) => (
            <span
              key={t}
              className="text-xs text-white/30 border border-white/10 px-3 py-1"
              style={{ borderRadius: "var(--radius-sm)" }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Right: form */}
      <div className="flex-1 flex items-center justify-center p-6" style={{ background: "var(--bg)" }}>
        <div className="w-full max-w-sm">
          {/* Mobile logo */}
          <div className="flex items-center gap-3 mb-10 lg:hidden">
            <div
              className="w-8 h-8 flex items-center justify-center"
              style={{ background: "var(--navy)", borderRadius: "var(--radius-sm)" }}
            >
              <span className="text-white font-bold" style={{ fontFamily: "Georgia, serif" }}>G</span>
            </div>
            <span className="font-bold text-[var(--navy)]" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
              GrandStay
            </span>
          </div>

          <div className="mb-8">
            <h2
              className="text-2xl font-semibold mb-1 text-[var(--text-1)]"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Sign in to your account
            </h2>
            <p className="text-[var(--text-2)] text-sm">Enter your guest credentials below.</p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-4 bg-white border border-[var(--border)] p-6 shadow-sm"
            style={{ borderRadius: "var(--radius-lg)" }}
          >
            <div>
              <label>Email address</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
            </div>
            <div>
              <label>Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required />
            </div>
            <button type="submit" disabled={loading} className="btn btn-primary w-full !py-3">
              {loading ? <><Spin /> Signing in…</> : "Sign In"}
            </button>
          </form>

          <p className="text-center text-sm mt-5 text-[var(--text-2)]">
            New guest?{" "}
            <Link href="/auth/register" className="text-[var(--navy)] font-medium hover:underline">
              Create account
            </Link>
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
