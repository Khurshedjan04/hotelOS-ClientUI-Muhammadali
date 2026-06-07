import Link from "next/link";

const FOOTER_LINKS = {
  "Hotel": [
    { label: "Our Story",      href: "/about" },
    { label: "Rooms & Suites", href: "/rooms" },
    { label: "Dining",         href: "/#dining" },
    { label: "Amenities",      href: "/#amenities" },
  ],
  "Guest Services": [
    { label: "Book a Room",  href: "/rooms" },
    { label: "My Bookings",  href: "/dashboard/bookings" },
    { label: "Room Service", href: "/dashboard/orders" },
    { label: "Contact Us",   href: "/contact" },
  ],
  "Policies": [
    { label: "Privacy Policy",      href: "/contact" },
    { label: "Terms & Conditions",  href: "/contact" },
    { label: "Cancellation Policy", href: "/contact" },
  ],
};

export default function Footer() {
  return (
    <footer style={{ background: "var(--navy-dark)" }} className="text-white">
      <div className="container max-w-[1200px] mx-auto px-6 pt-16 pb-10">

        {/* Top grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-8 h-8 flex items-center justify-center"
                style={{ background: "var(--gold)", borderRadius: "var(--radius-sm)" }}
              >
                <span className="text-white font-bold text-sm" style={{ fontFamily: "Georgia, serif" }}>G</span>
              </div>
              <div>
                <p
                  className="font-bold text-white text-[16px]"
                  style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                >
                  GrandStay
                </p>
                <p className="text-[9px] tracking-[0.2em] text-white/40 uppercase">Hotel & Suites</p>
              </div>
            </div>
            <p className="text-white/45 text-sm leading-relaxed max-w-[200px]">
              A sanctuary of elegance and modern comfort in the heart of the city.
            </p>
            <div className="flex gap-2.5 mt-5">
              {["I", "f", "X"].map((s, i) => (
                <button
                  key={i}
                  className="w-8 h-8 border border-white/15 flex items-center justify-center text-white/35 hover:border-[var(--gold)] hover:text-[var(--gold-mid)] transition-colors text-xs font-bold"
                  style={{ borderRadius: "var(--radius-sm)" }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <div key={group}>
              <p className="text-[10px] font-bold text-white/35 uppercase tracking-[0.15em] mb-4">{group}</p>
              <ul className="space-y-2.5">
                {links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-sm text-white/50 hover:text-white transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-8 border-b border-white/10 text-sm text-white/45">
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 flex items-center justify-center text-sm shrink-0"
              style={{ background: "rgba(184,134,45,0.2)", borderRadius: "var(--radius-sm)" }}
            >
              📍
            </div>
            <span>123 Grand Avenue, City Center</span>
          </div>
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 flex items-center justify-center text-sm shrink-0"
              style={{ background: "rgba(184,134,45,0.2)", borderRadius: "var(--radius-sm)" }}
            >
              📞
            </div>
            <span>+1 (800) 427-6378</span>
          </div>
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 flex items-center justify-center text-sm shrink-0"
              style={{ background: "rgba(184,134,45,0.2)", borderRadius: "var(--radius-sm)" }}
            >
              ✉️
            </div>
            <span>reservations@grandstay.com</span>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-8 text-xs text-white/25">
          <p>© {new Date().getFullYear()} GrandStay Hotel & Suites. All rights reserved.</p>
          <p>Powered by HotelOS</p>
        </div>
      </div>
    </footer>
  );
}
