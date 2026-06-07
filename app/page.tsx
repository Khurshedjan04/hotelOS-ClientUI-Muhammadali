"use client";
import { useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SearchWidget from "@/components/SearchWidget";
import RoomCard from "@/components/RoomCard";
import { useRoomStore } from "@/store/roomStore";

function AmenityItem({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  return (
    <div
      className="group flex flex-col items-center text-center p-6 bg-white border border-[var(--border)] hover:border-[var(--navy)] hover:shadow-md transition-all duration-200"
      style={{ borderRadius: "var(--radius-lg)" }}
    >
      <div
        className="w-12 h-12 flex items-center justify-center text-xl mb-4 group-hover:bg-[var(--navy)] group-hover:text-white transition-all"
        style={{ background: "var(--navy-pale)", borderRadius: "var(--radius-sm)" }}
      >
        {icon}
      </div>
      <h3 className="font-semibold text-[var(--text-1)] text-sm mb-1">{title}</h3>
      <p className="text-xs text-[var(--text-2)] leading-relaxed">{desc}</p>
    </div>
  );
}

function Testimonial({ name, country, text, stars }: { name: string; country: string; text: string; stars: number }) {
  return (
    <div className="bg-white border border-[var(--border)] p-6" style={{ borderRadius: "var(--radius-lg)" }}>
      <div className="flex gap-0.5 mb-4">
        {Array.from({ length: stars }).map((_, i) => (
          <span key={i} className="text-[var(--gold-mid)] text-base">★</span>
        ))}
      </div>
      <p className="text-[var(--text-2)] text-sm leading-relaxed mb-5">"{text}"</p>
      <div className="flex items-center gap-3">
        <div
          className="w-9 h-9 flex items-center justify-center font-bold text-white text-sm shrink-0"
          style={{ background: "var(--navy)", borderRadius: "var(--radius-sm)" }}
        >
          {name[0]}
        </div>
        <div>
          <p className="font-semibold text-[var(--text-1)] text-sm">{name}</p>
          <p className="text-[var(--text-3)] text-xs">{country}</p>
        </div>
      </div>
    </div>
  );
}

function StatBox({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <p className="text-3xl sm:text-4xl font-bold text-white mb-1"
        style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>{value}</p>
      <p className="text-white/50 text-xs tracking-widest uppercase">{label}</p>
    </div>
  );
}

export default function LandingPage() {
  const { results, loading, search } = useRoomStore();

  useEffect(() => { search(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const featured = results.slice(0, 3);

  return (
    <>
      <Navbar />

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, #0f2247 0%, #1e3c72 45%, #2d5499 75%, #1a3060 100%)" }}
        />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Gold glow */}
        <div
          className="absolute top-1/3 right-1/3 w-96 h-96 rounded-full opacity-[0.07] blur-3xl"
          style={{ background: "var(--gold)" }}
        />

        <div className="relative container max-w-[1200px] mx-auto px-6 pt-28 pb-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-[var(--gold-mid)]" />
              <span className="text-[var(--gold-mid)] text-[11px] font-bold tracking-[0.25em] uppercase">
                Luxury Hotel & Suites
              </span>
            </div>

            <h1
              className="text-white leading-[1.1] mb-6 font-light"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}
            >
              Where Every Stay
              <br />
              <em className="not-italic" style={{ color: "var(--gold-mid)" }}>Becomes a Memory</em>
            </h1>

            <p className="text-white/55 text-lg leading-relaxed mb-10 max-w-xl font-light">
              Experience the perfect blend of timeless elegance and modern comfort.
              From city-view rooms to family suites — your sanctuary awaits.
            </p>

            <SearchWidget />

            <div className="flex items-center gap-4 mt-8">
              <Link href="/rooms" className="text-white/40 text-sm hover:text-white/70 transition-colors flex items-center gap-1.5">
                <span>Explore all rooms</span>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <span className="text-white/15">|</span>
              <Link href="/about" className="text-white/40 text-sm hover:text-white/70 transition-colors">
                Our Story
              </Link>
            </div>
          </div>

          {/* Floating stat cards */}
          <div className="absolute bottom-8 right-6 hidden lg:flex flex-col gap-2.5">
            {[
              { n: "4.9★", l: "Guest Rating" },
              { n: "150+", l: "Rooms & Suites" },
              { n: "24/7", l: "Concierge" },
            ].map((s) => (
              <div
                key={s.l}
                className="bg-white/[0.08] backdrop-blur-sm border border-white/10 px-5 py-3 text-right"
                style={{ borderRadius: "var(--radius-sm)" }}
              >
                <p className="text-white font-bold text-xl leading-none" style={{ fontFamily: "var(--font-playfair), serif" }}>
                  {s.n}
                </p>
                <p className="text-white/40 text-xs mt-0.5">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ────────────────────────────────────────────── */}
      <section style={{ background: "var(--navy-dark)" }}>
        <div className="container max-w-[1200px] mx-auto px-6 py-10">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            <StatBox value="150+" label="Luxury Rooms" />
            <StatBox value="98%"  label="Guest Satisfaction" />
            <StatBox value="25yrs" label="Of Excellence" />
            <StatBox value="4.9★" label="Average Rating" />
          </div>
        </div>
      </section>

      {/* ── Featured Rooms ────────────────────────────────────── */}
      <section className="section" style={{ background: "var(--bg-alt)" }}>
        <div className="container max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12 gap-4">
            <div>
              <span className="overline overline-gold mb-2">Accommodation</span>
              <h2
                className="serif text-3xl sm:text-4xl text-[var(--text-1)]"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                Rooms & Suites
              </h2>
              <div className="divider mt-4" />
            </div>
            <p className="text-[var(--text-2)] max-w-xs text-sm leading-relaxed sm:text-right">
              Every room is a thoughtfully designed sanctuary, blending contemporary luxury with warm hospitality.
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[1, 2, 3].map((i) => (
                <div key={i} className="card animate-pulse overflow-hidden">
                  <div className="h-52 bg-[var(--bg)]" />
                  <div className="p-5 space-y-3">
                    <div className="h-4 bg-[var(--bg)] rounded w-2/3" />
                    <div className="h-3 bg-[var(--bg)] rounded w-1/2" />
                    <div className="h-10 bg-[var(--bg)] rounded mt-4" />
                  </div>
                </div>
              ))}
            </div>
          ) : featured.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {featured.map((r) => <RoomCard key={r.id} room={r} />)}
            </div>
          ) : (
            <div
              className="text-center py-12 bg-white border border-[var(--border)]"
              style={{ borderRadius: "var(--radius-lg)" }}
            >
              <p className="text-[var(--text-3)]">Loading available rooms…</p>
            </div>
          )}

          <div className="text-center mt-10">
            <Link href="/rooms" className="btn btn-outline">
              View All Rooms
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Experience ────────────────────────────────────────── */}
      <section className="section" style={{ background: "var(--bg)" }}>
        <div className="container max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="overline overline-gold mb-2">The GrandStay Way</span>
              <h2
                className="serif text-3xl sm:text-4xl text-[var(--text-1)] mb-4"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                An Experience Beyond a Stay
              </h2>
              <div className="divider" />
              <p className="text-[var(--text-2)] leading-relaxed mb-5">
                At GrandStay, we believe true luxury lies in the details — the freshly brewed coffee delivered to your room at dawn, the turndown service with handwritten notes, the concierge who remembers your preferences.
              </p>
              <p className="text-[var(--text-2)] leading-relaxed mb-8">
                Our team of hospitality professionals work around the clock to ensure that every moment of your stay exceeds expectations. We don't just provide a room; we craft an experience.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {[
                  { n: "1987", l: "Established" },
                  { n: "30+",  l: "Awards Won" },
                  { n: "50k+", l: "Happy Guests" },
                  { n: "5★",   l: "Forbes Rating" },
                ].map((s) => (
                  <div
                    key={s.l}
                    className="bg-white border border-[var(--border)] p-4"
                    style={{ borderRadius: "var(--radius-md)" }}
                  >
                    <p
                      className="text-2xl font-bold text-[var(--navy)] serif"
                      style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                    >
                      {s.n}
                    </p>
                    <p className="text-sm text-[var(--text-2)] mt-0.5">{s.l}</p>
                  </div>
                ))}
              </div>
              <Link href="/about" className="btn btn-primary">Discover Our Story</Link>
            </div>

            {/* Photo collage — different images */}
            <div className="grid grid-cols-2 gap-3 max-w-md mx-auto lg:mx-0">
              <div className="space-y-3">
                <div className="h-48 overflow-hidden relative" style={{ borderRadius: "var(--radius-lg)" }}>
                  <img
                    src="https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=400&h=300&fit=crop&auto=format&q=80"
                    alt="Hotel room"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div
                  className="h-32 flex items-center justify-center p-5"
                  style={{ background: "var(--navy)", borderRadius: "var(--radius-lg)" }}
                >
                  <p
                    className="text-white font-light text-center text-sm leading-relaxed italic"
                    style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                  >
                    "Crafting memories since 1987"
                  </p>
                </div>
              </div>
              <div className="space-y-3 mt-6">
                <div className="h-32 overflow-hidden relative" style={{ borderRadius: "var(--radius-lg)" }}>
                  <img
                    src="https://images.unsplash.com/photo-1524069290529-e0de3bc17fe2?w=400&h=200&fit=crop&auto=format&q=80"
                    alt="Executive suite"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="h-48 overflow-hidden relative" style={{ borderRadius: "var(--radius-lg)" }}>
                  <img
                    src="https://images.unsplash.com/photo-1513694203232-719a6e54dc1b?w=400&h=300&fit=crop&auto=format&q=80"
                    alt="Luxury room"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Amenities ─────────────────────────────────────────── */}
      <section id="amenities" className="section" style={{ background: "var(--bg-alt)" }}>
        <div className="container max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-12">
            <span className="overline overline-gold mb-2">What We Offer</span>
            <h2
              className="serif text-3xl sm:text-4xl text-[var(--text-1)] mb-4"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              World-Class Amenities
            </h2>
            <div className="divider divider-center" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { icon: "🌐", title: "Free WiFi",      desc: "High-speed throughout" },
              { icon: "🍽️", title: "Fine Dining",    desc: "Award-winning cuisine" },
              { icon: "🏊", title: "Rooftop Pool",   desc: "Open year-round" },
              { icon: "💆", title: "Spa & Wellness", desc: "Full-service spa" },
              { icon: "🏋️", title: "Fitness Center", desc: "24/7 access" },
              { icon: "🚗", title: "Valet Parking",  desc: "Complimentary" },
            ].map((a) => <AmenityItem key={a.title} {...a} />)}
          </div>
        </div>
      </section>

      {/* ── Dining ────────────────────────────────────────────── */}
      <section id="dining" style={{ background: "var(--bg)" }}>
        <div className="container max-w-[1200px] mx-auto px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="h-[420px] overflow-hidden relative" style={{ borderRadius: "var(--radius-xl)" }}>
              <img
                src="https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=700&h=500&fit=crop&auto=format&q=80"
                alt="Fine dining restaurant"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[var(--navy-dark)]/50" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8 text-center">
                <span className="text-4xl mb-4">🍷</span>
                <h3
                  className="serif text-2xl font-light mb-2"
                  style={{ fontFamily: "var(--font-playfair), serif" }}
                >
                  The Grand Table
                </h3>
                <p className="text-white/70 text-sm">Fine dining restaurant</p>
                <div className="mt-4 flex gap-2">
                  {["Breakfast", "Lunch", "Dinner"].map((t) => (
                    <span
                      key={t}
                      className="text-xs px-3 py-1 bg-white/15 text-white/80"
                      style={{ borderRadius: "var(--radius-sm)" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <span className="overline overline-gold mb-2">Culinary Excellence</span>
              <h2
                className="serif text-3xl sm:text-4xl text-[var(--text-1)] mb-4"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                Dining Redefined
              </h2>
              <div className="divider" />
              <p className="text-[var(--text-2)] leading-relaxed mb-6">
                From the handcrafted breakfast menu to our celebrated five-course dinner, every meal at GrandStay is a culinary journey. Our executive chef sources the finest local and seasonal ingredients.
              </p>

              <div className="space-y-3 mb-8">
                {[
                  { name: "The Grand Table",  desc: "Fine dining, Floors 1–2 · Daily 7am–11pm" },
                  { name: "The Terrace Bar",  desc: "Cocktails & light bites · Rooftop level" },
                  { name: "In-Room Dining",   desc: "24/7 room service for active stays" },
                ].map((d) => (
                  <div
                    key={d.name}
                    className="flex gap-4 items-start p-4 bg-white border border-[var(--border)]"
                    style={{ borderRadius: "var(--radius-md)" }}
                  >
                    <div className="w-1 min-h-[40px] self-stretch bg-[var(--navy)] shrink-0" style={{ borderRadius: "2px" }} />
                    <div>
                      <p className="font-semibold text-[var(--text-1)] text-sm">{d.name}</p>
                      <p className="text-[var(--text-3)] text-xs mt-0.5">{d.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-sm text-[var(--text-3)] italic">
                Room service available for guests with active check-in via the guest portal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ──────────────────────────────────────── */}
      <section className="section" style={{ background: "var(--bg-alt)" }}>
        <div className="container max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-12">
            <span className="overline overline-gold mb-2">Guest Stories</span>
            <h2
              className="serif text-3xl sm:text-4xl text-[var(--text-1)] mb-4"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              What Our Guests Say
            </h2>
            <div className="divider divider-center" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <Testimonial name="Sophia Williams" country="United Kingdom" stars={5}
              text="Absolutely breathtaking. The Business Suite exceeded every expectation — the views, the service, the dining. We'll be back for our anniversary." />
            <Testimonial name="Marco Delgado" country="Spain" stars={5}
              text="The concierge team remembered our preferences from our last visit. That level of personal attention is rare. GrandStay is our home away from home." />
            <Testimonial name="Aiko Tanaka" country="Japan" stars={5}
              text="The Family Suite was perfect for our children. Spacious, spotlessly clean, and the in-room dining menu was excellent. Highly recommended." />
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden py-24"
        style={{ background: "linear-gradient(135deg, var(--navy-dark) 0%, var(--navy) 50%, var(--navy-mid) 100%)" }}
      >
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative container max-w-[1200px] mx-auto px-6 text-center">
          <span className="overline text-[var(--gold-mid)] mb-4 !text-xs">Limited Availability</span>
          <h2
            className="serif text-3xl sm:text-5xl text-white mb-6 font-light mt-3"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            Your Perfect Stay Awaits
          </h2>
          <p className="text-white/50 text-lg mb-10 max-w-xl mx-auto leading-relaxed font-light">
            Reserve your room today and receive complimentary breakfast for two, early check-in, and welcome amenities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/rooms" className="btn btn-gold !px-8 !py-3.5 text-base">
              Reserve Your Room
            </Link>
            <Link
              href="/contact"
              className="btn text-white border border-white/25 hover:bg-white/10 !px-8 !py-3.5 text-base"
              style={{ borderRadius: "var(--radius-md)" }}
            >
              Contact Concierge
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
