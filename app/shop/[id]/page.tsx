"use client";
import { useState, use } from "react";
import Link from "next/link";
import Image from "next/image";

const products: Record<number, {
  id: number; name: string; tag: string; price: number;
  category: string; gender: string; sizes: number[];
  description: string; delivery: string; img: string; imgs: string[];
}> = {
  1: { id: 1, name: "Ribbed Foam Slides", tag: "Yeezy-Inspired", price: 150, category: "Slides", gender: "Unisex", sizes: [38,39,40,41,42,43,44], description: "Lightweight ribbed EVA foam construction with cushioned footbed. Anti-slip sole. Perfect for everyday Accra heat.", delivery: "Same day delivery within Accra. Order before 2PM.", img: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=800&q=80", imgs: ["https://images.unsplash.com/photo-1603487742131-4160ec999306?w=800&q=80","https://images.unsplash.com/photo-1512374382149-233c42b6a83b?w=800&q=80"] },
  2: { id: 2, name: "Low-Top White Sneakers", tag: "AF1-Style", price: 220, category: "Sneakers", gender: "Unisex", sizes: [39,40,41,42,43,44,45], description: "Classic clean white leather-look low-top. Versatile, clean, essential. Goes with anything in your wardrobe.", delivery: "Same day delivery within Accra. Order before 2PM.", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80", imgs: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80","https://images.unsplash.com/photo-1463100099107-aa0980c362e6?w=800&q=80"] },
  3: { id: 3, name: "Puffy Cloud Slides", tag: "Trending", price: 130, category: "Slides", gender: "Unisex", sizes: [36,37,38,39,40,41,42], description: "Pillow-soft cushioned slides. Ultra lightweight, maximum comfort. Currently one of our fastest moving styles.", delivery: "Same day delivery within Accra. Order before 2PM.", img: "https://images.unsplash.com/photo-1512374382149-233c42b6a83b?w=800&q=80", imgs: ["https://images.unsplash.com/photo-1512374382149-233c42b6a83b?w=800&q=80","https://images.unsplash.com/photo-1603487742131-4160ec999306?w=800&q=80"] },
  4: { id: 4, name: "High-Top Street Kicks", tag: "Jordan-Style", price: 280, category: "Sneakers", gender: "Men", sizes: [40,41,42,43,44,45], description: "Bold high-top silhouette with padded ankle collar. Street-ready, statement piece energy.", delivery: "Same day delivery within Accra. Order before 2PM.", img: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=800&q=80", imgs: ["https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=800&q=80","https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&q=80"] },
  5: { id: 5, name: "Women's Flat Sandals", tag: "Bestseller", price: 110, category: "Sandals", gender: "Women", sizes: [36,37,38,39,40,41], description: "Clean, versatile flat sandals. Office to beach, casual to evening. Our top selling women's style.", delivery: "Same day delivery within Accra. Order before 2PM.", img: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80", imgs: ["https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80","https://images.unsplash.com/photo-1556048219-bb6978360b84?w=800&q=80"] },
  6: { id: 6, name: "Double-Strap Slides", tag: "Designer-Style", price: 180, category: "Slides", gender: "Unisex", sizes: [38,39,40,41,42,43], description: "Premium double-strap construction. Adjustable fit, elevated look. Inspired by luxury resort wear.", delivery: "Same day delivery within Accra. Order before 2PM.", img: "https://images.unsplash.com/photo-1556048219-bb6978360b84?w=800&q=80", imgs: ["https://images.unsplash.com/photo-1556048219-bb6978360b84?w=800&q=80","https://images.unsplash.com/photo-1603487742131-4160ec999306?w=800&q=80"] },
  7: { id: 7, name: "Canvas Low Tops", tag: "Classic", price: 160, category: "Sneakers", gender: "Unisex", sizes: [38,39,40,41,42,43,44], description: "Timeless canvas construction. Lightweight, breathable — perfect for Accra weather.", delivery: "Same day delivery within Accra. Order before 2PM.", img: "https://images.unsplash.com/photo-1463100099107-aa0980c362e6?w=800&q=80", imgs: ["https://images.unsplash.com/photo-1463100099107-aa0980c362e6?w=800&q=80","https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80"] },
  8: { id: 8, name: "Chunky Dad Sneakers", tag: "Streetwear", price: 240, category: "Sneakers", gender: "Unisex", sizes: [39,40,41,42,43,44], description: "Bold chunky sole with layered upper. The statement sneaker of the season.", delivery: "Same day delivery within Accra. Order before 2PM.", img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&q=80", imgs: ["https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&q=80","https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=800&q=80"] },
};

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const product = products[parseInt(id)];
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [activeImg, setActiveImg] = useState(0);

  if (!product) return (
    <div style={{ paddingTop: 120, textAlign: "center", padding: "120px 40px" }}>
      <h2 className="font-display" style={{ fontSize: 48, color: "var(--text-primary)" }}>PRODUCT NOT FOUND</h2>
      <Link href="/shop" className="btn-primary" style={{ textDecoration: "none", marginTop: 24, display: "inline-flex" }}>Back to Shop</Link>
    </div>
  );

  const handleOrder = () => {
    if (!selectedSize) { alert("Please select a size first!"); return; }
    const msg = `Hi! I want to order:\n\nProduct: ${product.name}\nSize: ${selectedSize}\nPrice: GHS ${product.price}\n\nPlease confirm availability.`;
    window.open(`https://wa.me/233000000000?text=${encodeURIComponent(msg)}`, "_blank");
  };

  const handleHubtel = () => {
    if (!selectedSize) { alert("Please select a size first!"); return; }
    alert("Redirecting to Hubtel checkout... (Configure your Hubtel merchant link here)");
  };

  return (
    <div style={{ paddingTop: 90, minHeight: "100vh", background: "var(--bg)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 40px" }}>
        <div style={{ marginBottom: 40, display: "flex", gap: 8, alignItems: "center" }}>
          <Link href="/shop" style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: 13, fontFamily: "Syne" }}>Shop</Link>
          <span style={{ color: "var(--text-muted)" }}>/</span>
          <span style={{ color: "var(--text-primary)", fontSize: 13, fontFamily: "Syne" }}>{product.name}</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80 }}>
          {/* Images */}
          <div>
            <div style={{ aspectRatio: "1/1", position: "relative", overflow: "hidden", border: "1px solid var(--border)", marginBottom: 12 }}>
              <Image src={product.imgs[activeImg]} alt={product.name} fill style={{ objectFit: "cover" }} sizes="(max-width: 768px) 100vw, 50vw" />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, background: "linear-gradient(90deg, var(--accent), transparent)" }} />
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              {product.imgs.map((img, i) => (
                <button key={i} onClick={() => setActiveImg(i)} style={{
                  width: 72, height: 72, position: "relative", overflow: "hidden",
                  border: `2px solid ${activeImg === i ? "var(--accent)" : "var(--border)"}`,
                  cursor: "pointer", padding: 0, background: "none",
                }}>
                  <Image src={img} alt={`View ${i+1}`} fill style={{ objectFit: "cover" }} sizes="72px" />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div>
            <div className="section-label" style={{ marginBottom: 8 }}>{product.category} · {product.gender}</div>
            <h1 className="font-display" style={{ fontSize: "clamp(32px, 4vw, 56px)", lineHeight: 1, marginBottom: 16, color: "var(--text-primary)" }}>{product.name.toUpperCase()}</h1>
            <div className="font-heading" style={{ fontSize: 36, fontWeight: 800, color: "var(--accent)", marginBottom: 32 }}>GHS {product.price}</div>

            <p style={{ color: "var(--text-secondary)", fontSize: 15, lineHeight: 1.8, marginBottom: 40, borderLeft: "2px solid var(--accent)", paddingLeft: 16 }}>
              {product.description}
            </p>

            <div style={{ marginBottom: 32 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                <div className="section-label">Select Size (EU)</div>
                {selectedSize && <span style={{ fontFamily: "Syne", fontSize: 11, color: "var(--accent)" }}>EU {selectedSize} selected</span>}
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {product.sizes.map(size => (
                  <button key={size} onClick={() => setSelectedSize(size)} style={{
                    width: 52, height: 52, fontFamily: "Syne", fontWeight: 700, fontSize: 13,
                    background: selectedSize === size ? "var(--accent)" : "transparent",
                    color: selectedSize === size ? "#f5f0e8" : "var(--text-muted)",
                    border: `1px solid ${selectedSize === size ? "var(--accent)" : "var(--border)"}`,
                    cursor: "pointer", transition: "all 0.2s",
                  }}>{size}</button>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32 }}>
              <button onClick={handleHubtel} className="btn-primary" style={{ justifyContent: "center", fontSize: 14 }}>Pay with Hubtel →</button>
              <button onClick={handleOrder} className="btn-outline" style={{ justifyContent: "center" }}>Order via WhatsApp</button>
            </div>

            <div style={{ background: "var(--bg-section)", padding: "20px 24px", borderLeft: "2px solid var(--border)" }}>
              <div className="section-label" style={{ marginBottom: 8 }}>Delivery Info</div>
              <p style={{ color: "var(--text-muted)", fontSize: 13, lineHeight: 1.7 }}>{product.delivery}</p>
            </div>
          </div>
        </div>
      </div>
      <style>{`@media (max-width: 768px) { div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; gap: 40px !important; } div[style*="padding: 60px 40px"] { padding: 32px 20px !important; } }`}</style>
    </div>
  );
}
