"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      padding: scrolled ? "12px 40px" : "20px 40px",
      background: scrolled ? "color-mix(in srgb, var(--bg) 95%, transparent)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid var(--border)" : "none",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      transition: "all 0.3s ease",
    }}>
      <Link href="/" style={{ textDecoration: "none" }}>
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
          <span className="font-display" style={{ fontSize: 28, color: "var(--text-primary)", letterSpacing: "0.08em" }}>DRIPPED</span>
          <span style={{ fontFamily: "Syne", fontSize: 9, letterSpacing: "0.35em", color: "var(--accent)", textTransform: "uppercase", marginTop: -2 }}>AFRICA</span>
        </div>
      </Link>

      <div style={{ display: "flex", gap: 40, alignItems: "center" }} className="desktop-nav">
        {[["Home", "/"], ["Shop", "/shop"], ["Contact", "/contact"]].map(([label, href]) => (
          <Link key={label} href={href} style={{
            fontFamily: "Syne", fontSize: 12, fontWeight: 600, letterSpacing: "0.15em",
            textTransform: "uppercase", color: "var(--text-primary)", textDecoration: "none", opacity: 0.7,
            transition: "opacity 0.2s, color 0.2s",
          }}
          onMouseEnter={e => { (e.target as HTMLElement).style.opacity = "1"; (e.target as HTMLElement).style.color = "var(--accent)"; }}
          onMouseLeave={e => { (e.target as HTMLElement).style.opacity = "0.7"; (e.target as HTMLElement).style.color = "var(--text-primary)"; }}
          >{label}</Link>
        ))}
        <ThemeToggle />
        <Link href="/shop" className="btn-primary" style={{ textDecoration: "none", padding: "10px 24px" }}>
          Shop Now →
        </Link>
      </div>

      <div style={{ display: "flex", gap: 12, alignItems: "center" }} className="mobile-controls">
        <ThemeToggle />
        <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: "none", border: "none", display: "flex", flexDirection: "column", gap: 5, padding: 4 }}>
          <span style={{ width: 24, height: 2, background: "var(--text-primary)", display: "block", transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translate(5px,5px)" : "none" }} />
          <span style={{ width: 24, height: 2, background: "var(--text-primary)", display: "block", opacity: menuOpen ? 0 : 1, transition: "all 0.3s" }} />
          <span style={{ width: 24, height: 2, background: "var(--text-primary)", display: "block", transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translate(5px,-5px)" : "none" }} />
        </button>
      </div>

      {menuOpen && (
        <div style={{
          position: "fixed", inset: 0, top: 60, background: "var(--bg)",
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          gap: 40, zIndex: 999,
        }}>
          {[["Home", "/"], ["Shop", "/shop"], ["Contact", "/contact"]].map(([label, href]) => (
            <Link key={label} href={href} onClick={() => setMenuOpen(false)} style={{
              fontFamily: "Bebas Neue", fontSize: 48, letterSpacing: "0.05em",
              color: "var(--text-primary)", textDecoration: "none",
            }}>{label}</Link>
          ))}
        </div>
      )}

      <style>{`
        .mobile-controls { display: none !important; }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-controls { display: flex !important; }
          nav { padding: 16px 20px !important; }
        }
      `}</style>
    </nav>
  );
}
