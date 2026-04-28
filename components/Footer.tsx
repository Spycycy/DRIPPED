"use client";
import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ background: "var(--bg-section)", borderTop: "1px solid var(--border)", padding: "60px 40px 30px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 60, marginBottom: 50 }}>
          <div>
            <div style={{ marginBottom: 16 }}>
              <div className="font-display" style={{ fontSize: 36, color: "var(--text-primary)" }}>DRIPPED</div>
              <div style={{ fontFamily: "Syne", fontSize: 9, letterSpacing: "0.35em", color: "var(--accent)", textTransform: "uppercase" }}>AFRICA</div>
            </div>
            <p style={{ color: "var(--text-muted)", fontSize: 14, lineHeight: 1.8, maxWidth: 280 }}>
              Accra&apos;s freshest footwear destination. Inspired styles, real prices, same-day delivery across Accra.
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
              {["IG", "TT", "TW"].map(s => (
                <div key={s} style={{
                  width: 36, height: 36, border: "1px solid var(--border)", display: "flex",
                  alignItems: "center", justifyContent: "center",
                  fontFamily: "Syne", fontSize: 10, fontWeight: 700, color: "var(--text-muted)",
                  cursor: "pointer", transition: "all 0.2s",
                }}>{s}</div>
              ))}
            </div>
          </div>
          <div>
            <div className="section-label" style={{ marginBottom: 20 }}>Navigate</div>
            {[["Home", "/"], ["Shop", "/shop"], ["Contact", "/contact"]].map(([label, href]) => (
              <div key={label} style={{ marginBottom: 12 }}>
                <Link href={href} style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: 14, transition: "color 0.2s" }}>{label}</Link>
              </div>
            ))}
          </div>
          <div>
            <div className="section-label" style={{ marginBottom: 20 }}>Find Us</div>
            <p style={{ color: "var(--text-muted)", fontSize: 14, lineHeight: 2 }}>
              Accra, Ghana<br />
              Delivery within Accra only<br />
              <span style={{ color: "var(--accent)" }}>WhatsApp orders welcome</span>
            </p>
          </div>
        </div>
        <div style={{ borderTop: "1px solid var(--border)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <span style={{ color: "var(--text-muted)", fontSize: 12 }}>© 2025 Dripped Africa. All rights reserved.</span>
          <span style={{ color: "var(--text-muted)", fontSize: 12, fontFamily: "Syne", opacity: 0.4 }}>ACCRA · GHANA · AFRICA</span>
        </div>
      </div>
      <style>{`@media (max-width: 768px) { footer > div > div:first-child { grid-template-columns: 1fr !important; gap: 32px !important; } footer { padding: 40px 20px 24px !important; } }`}</style>
    </footer>
  );
}
