"use client";
import Link from "next/link";
import Image from "next/image";

const featured = [
  { id: 1, name: "Ribbed Foam Slides", tag: "Yeezy-Inspired", price: 150, category: "Slides", img: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600&q=80" },
  { id: 2, name: "Low-Top White Sneakers", tag: "AF1-Style", price: 220, category: "Sneakers", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80" },
  { id: 3, name: "Puffy Cloud Slides", tag: "Trending", price: 130, category: "Slides", img: "https://images.unsplash.com/photo-1512374382149-233c42b6a83b?w=600&q=80" },
  { id: 4, name: "High-Top Street Kicks", tag: "Jordan-Style", price: 280, category: "Sneakers", img: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=600&q=80" },
];

const lookbook = [
  { img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&q=80", aspect: "3/4" },
  { img: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&q=80", aspect: "3/5" },
  { img: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&q=80", aspect: "3/4" },
  { img: "https://images.unsplash.com/photo-1540221652346-e5dd6b50f3e7?w=400&q=80", aspect: "3/5" },
  { img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&q=80", aspect: "3/4" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section style={{
        minHeight: "100vh", display: "flex", alignItems: "center",
        padding: "120px 40px 80px",
        background: "var(--bg)",
        position: "relative", overflow: "hidden",
      }}>
        {/* Big BG text */}
        <div className="font-display" style={{
          position: "absolute", fontSize: "22vw", color: "var(--text-primary)",
          opacity: 0.03, lineHeight: 1, top: "50%", left: "50%",
          transform: "translate(-50%, -50%)", whiteSpace: "nowrap", userSelect: "none",
        }}>DRIPPED</div>

        {/* Accent left bar */}
        <div style={{ position: "absolute", top: 0, left: 0, width: 4, height: "60%", background: "var(--accent)" }} />

        <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%", position: "relative" }}>
          <div style={{ maxWidth: 700 }}>
            <div className="tag animate-fade-up" style={{ marginBottom: 24 }}>New Arrivals — Accra</div>

            <h1 className="font-display animate-fade-up delay-1" style={{
              fontSize: "clamp(64px, 10vw, 140px)", lineHeight: 0.9,
              color: "var(--text-primary)", marginBottom: 32,
            }}>
              FRESH<br />
              <span style={{ color: "var(--accent)", WebkitTextStroke: "2px var(--accent)", WebkitTextFillColor: "transparent" }}>DRIP</span><br />
              DAILY
            </h1>

            <p className="animate-fade-up delay-2" style={{
              fontSize: 17, color: "var(--text-secondary)", maxWidth: 420,
              lineHeight: 1.8, marginBottom: 40,
              fontFamily: "var(--font-dm), 'DM Sans', sans-serif",
            }}>
              Slides, sneakers and street-ready footwear. Sourced fresh from Kantamanto, delivered same day across Accra.
            </p>

            <div className="animate-fade-up delay-3" style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <Link href="/shop" className="btn-primary" style={{ textDecoration: "none" }}>Shop the Collection →</Link>
              <Link href="/contact" className="btn-outline" style={{ textDecoration: "none" }}>WhatsApp Order</Link>
            </div>

            {/* Stats */}
            <div className="animate-fade-up delay-4" style={{
              display: "flex", gap: 48, marginTop: 64, paddingTop: 40,
              borderTop: "1px solid var(--border)",
            }}>
              {[["Same Day", "Delivery in Accra"], ["Fresh Stock", "Weekly Drops"], ["100%", "Secure Checkout"]].map(([num, label]) => (
                <div key={num}>
                  <div className="font-heading" style={{ fontSize: 20, fontWeight: 800, color: "var(--text-primary)" }}>{num}</div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div style={{ background: "var(--accent)", padding: "14px 0", overflow: "hidden" }}>
        <div className="animate-marquee" style={{ display: "flex", gap: 48, whiteSpace: "nowrap" }}>
          {Array(4).fill(["SLIDES", "SNEAKERS", "SAME DAY DELIVERY", "ACCRA ONLY", "FRESH DROPS", "DRIPPED AFRICA"]).flat().map((text, i) => (
            <span key={i} className="font-display" style={{ fontSize: 18, letterSpacing: "0.1em", color: "#0a0a0a" }}>
              {text} <span style={{ opacity: 0.4 }}>✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <section style={{ padding: "100px 40px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 56 }}>
          <div>
            <div className="section-label" style={{ marginBottom: 12 }}>Featured Drops</div>
            <h2 className="font-display" style={{ fontSize: "clamp(36px, 5vw, 64px)", color: "var(--text-primary)" }}>THE COLLECTION</h2>
          </div>
          <Link href="/shop" className="btn-outline" style={{ textDecoration: "none" }}>View All →</Link>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 24 }}>
          {featured.map((product) => (
            <Link key={product.id} href={`/shop/${product.id}`} style={{ textDecoration: "none" }} className="card-hover">
              <div>
                <div style={{
                  aspectRatio: "4/5", position: "relative", overflow: "hidden",
                  marginBottom: 16, border: "1px solid var(--border)",
                }}>
                  <Image
                    src={product.img}
                    alt={product.name}
                    fill
                    style={{ objectFit: "cover" }}
                    sizes="(max-width: 768px) 100vw, 300px"
                  />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 55%)", zIndex: 1 }} />
                  <div style={{ position: "absolute", top: 14, left: 14, zIndex: 2 }}>
                    <span className="tag">{product.tag}</span>
                  </div>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div className="section-label" style={{ marginBottom: 4 }}>{product.category}</div>
                    <div className="font-heading" style={{ fontWeight: 700, fontSize: 15, color: "var(--text-primary)" }}>{product.name}</div>
                  </div>
                  <div className="font-heading" style={{ fontWeight: 800, fontSize: 17, color: "var(--accent)" }}>GHS {product.price}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Lookbook / Vibe section */}
      <section style={{ padding: "0 0 100px", overflow: "hidden" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 40 }}>
            <div>
              <div className="section-label" style={{ marginBottom: 12 }}>The Vibe</div>
              <h2 className="font-display" style={{ fontSize: "clamp(36px, 5vw, 64px)", color: "var(--text-primary)" }}>ACCRA DRIP</h2>
            </div>
            <p style={{ color: "var(--text-muted)", fontSize: 13, maxWidth: 280, textAlign: "right", lineHeight: 1.7, fontFamily: "'DM Sans', sans-serif" }}>
              Street-ready styles for Accra&apos;s finest. Fresh fits, same day.
            </p>
          </div>

          {/* Masonry-style strip */}
          <div style={{ display: "flex", gap: 12, alignItems: "flex-end", height: 480 }}>
            {lookbook.map((item, i) => (
              <div key={i} style={{
                flex: i === 2 ? "1.5" : "1",
                height: i % 2 === 0 ? "100%" : "80%",
                position: "relative", overflow: "hidden",
                border: "1px solid var(--border)",
                flexShrink: 0,
              }}>
                <Image
                  src={item.img}
                  alt={`Dripped Africa lookbook ${i + 1}`}
                  fill
                  style={{ objectFit: "cover", transition: "transform 0.6s ease" }}
                  sizes="(max-width: 768px) 50vw, 20vw"
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 60%)" }} />
                {i === 2 && (
                  <div style={{ position: "absolute", bottom: 24, left: 24, zIndex: 2 }}>
                    <div className="font-display" style={{ fontSize: 32, color: "#f5f0e8", lineHeight: 1 }}>FRESH<br />EVERY<br />WEEK</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section style={{ background: "var(--bg-card)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", padding: "40px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 40 }}>
          {[
            ["🚚", "Same Day Delivery", "Order before 2PM, get it today within Accra"],
            ["🔒", "Secure Checkout", "Pay safely via Hubtel or WhatsApp"],
            ["✨", "Fresh Sourced", "Every piece handpicked from Kantamanto"],
            ["💬", "WhatsApp Support", "Questions? Hit us up anytime"],
          ].map(([icon, title, desc]) => (
            <div key={title} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
              <span style={{ fontSize: 22, flexShrink: 0, marginTop: 2 }}>{icon}</span>
              <div>
                <div className="font-heading" style={{ fontWeight: 700, fontSize: 14, color: "var(--text-primary)", marginBottom: 4 }}>{title}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)", lineHeight: 1.6 }}>{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{
        padding: "100px 40px", textAlign: "center",
        background: "var(--bg)",
      }}>
        <div className="section-label" style={{ marginBottom: 16 }}>Ready to Get Dripped?</div>
        <h2 className="font-display" style={{ fontSize: "clamp(40px, 7vw, 90px)", marginBottom: 32, lineHeight: 1, color: "var(--text-primary)" }}>
          SHOP THE<br /><span style={{ color: "var(--accent)" }}>DROP</span>
        </h2>
        <Link href="/shop" className="btn-primary" style={{ textDecoration: "none", fontSize: 14 }}>
          Explore All Styles →
        </Link>
      </section>

      <style>{`@media (max-width: 768px) {
        section { padding-left: 20px !important; padding-right: 20px !important; }
        div[style*="height: 480px"] { height: 320px !important; }
        div[style*="grid-template-columns: repeat(4"] { grid-template-columns: repeat(2,1fr) !important; gap: 24px !important; }
      `}</style>
    </>
  );
}
