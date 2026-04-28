"use client";
import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = () => {
    if (!form.name || !form.phone || !form.message) { alert("Please fill all fields"); return; }
    const msg = `Name: ${form.name}\nPhone: ${form.phone}\n\nMessage: ${form.message}`;
    window.open(`https://wa.me/233000000000?text=${encodeURIComponent(msg)}`, "_blank");
    setSent(true);
  };

  return (
    <div style={{ paddingTop: 90, minHeight: "100vh" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 100 }}>
          {/* Left */}
          <div>
            <div className="section-label" style={{ marginBottom: 12 }}>Get in Touch</div>
            <h1 className="font-display" style={{ fontSize: "clamp(40px, 6vw, 80px)", lineHeight: 1, marginBottom: 32 }}>
              TALK<br />TO US
            </h1>
            <p style={{ color: "rgba(245,240,232,0.6)", lineHeight: 1.9, fontSize: 15, marginBottom: 48, maxWidth: 360 }}>
              Questions about sizing, delivery, or want to make a bulk order? Hit us up directly. We typically reply within the hour.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
              {[
                ["WhatsApp", "Our fastest response channel. Message us anytime.", "wa.me/233000000000"],
                ["Instagram", "See our latest drops and DM us directly.", "@drippedafrica"],
                ["TikTok", "Watch our Kantamanto hauls and new arrivals.", "@drippedafrica"],
                ["Location", "We deliver across Accra only. No pickup.", "Accra, Ghana"],
              ].map(([title, desc, val]) => (
                <div key={title} style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
                  <div style={{
                    width: 40, height: 40, border: "1px solid rgba(255,61,0,0.3)",
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                  }}>
                    <div style={{ width: 8, height: 8, background: "var(--accent)", borderRadius: "50%" }} />
                  </div>
                  <div>
                    <div className="font-heading" style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{title}</div>
                    <div style={{ color: "var(--text-muted)", fontSize: 13, marginBottom: 2 }}>{desc}</div>
                    <div style={{ color: "var(--accent)", fontSize: 13, fontFamily: "Syne" }}>{val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div>
            {sent ? (
              <div style={{
                height: "100%", display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center", textAlign: "center",
              }}>
                <div className="font-display" style={{ fontSize: 80, color: "var(--accent)", marginBottom: 16 }}>✓</div>
                <h3 className="font-display" style={{ fontSize: 40, marginBottom: 12 }}>MESSAGE SENT</h3>
                <p style={{ color: "var(--text-muted)", fontSize: 14 }}>We&apos;ll get back to you on WhatsApp shortly.</p>
              </div>
            ) : (
              <div style={{ background: "#0d0d0d", padding: "48px 40px", border: "1px solid #1a1a1a" }}>
                <div className="font-heading" style={{ fontWeight: 800, fontSize: 20, marginBottom: 32 }}>Send a Message</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <div>
                    <div className="section-label" style={{ marginBottom: 8 }}>Your Name</div>
                    <input
                      placeholder="Kwame Mensah"
                      value={form.name}
                      onChange={e => setForm({...form, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <div className="section-label" style={{ marginBottom: 8 }}>Phone / WhatsApp</div>
                    <input
                      placeholder="0244 000 000"
                      value={form.phone}
                      onChange={e => setForm({...form, phone: e.target.value})}
                    />
                  </div>
                  <div>
                    <div className="section-label" style={{ marginBottom: 8 }}>Message</div>
                    <textarea
                      placeholder="I'm interested in the Ribbed Foam Slides in size 42..."
                      value={form.message}
                      onChange={e => setForm({...form, message: e.target.value})}
                      rows={5}
                      style={{ resize: "vertical" }}
                    />
                  </div>
                  <button onClick={handleSubmit} className="btn-primary" style={{ justifyContent: "center", marginTop: 8 }}>
                    Send via WhatsApp →
                  </button>
                  <p style={{ color: "var(--text-muted)", fontSize: 12, textAlign: "center", marginTop: 8 }}>
                    This will open WhatsApp with your message pre-filled
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; gap: 48px !important; }
          div[style*="padding: 60px 40px"] { padding: 32px 20px !important; }
        }
      `}</style>
    </div>
  );
}
