"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const products = [
  { id: 1, name: "Ribbed Foam Slides", tag: "Yeezy-Inspired", price: 150, category: "Slides", gender: "Unisex", img: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600&q=80" },
  { id: 2, name: "Low-Top White Sneakers", tag: "AF1-Style", price: 220, category: "Sneakers", gender: "Unisex", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80" },
  { id: 3, name: "Puffy Cloud Slides", tag: "Trending", price: 130, category: "Slides", gender: "Unisex", img: "https://images.unsplash.com/photo-1512374382149-233c42b6a83b?w=600&q=80" },
  { id: 4, name: "High-Top Street Kicks", tag: "Jordan-Style", price: 280, category: "Sneakers", gender: "Men", img: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=600&q=80" },
  { id: 5, name: "Women's Flat Sandals", tag: "Bestseller", price: 110, category: "Sandals", gender: "Women", img: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80" },
  { id: 6, name: "Double-Strap Slides", tag: "Designer-Style", price: 180, category: "Slides", gender: "Unisex", img: "https://images.unsplash.com/photo-1556048219-bb6978360b84?w=600&q=80" },
  { id: 7, name: "Canvas Low Tops", tag: "Classic", price: 160, category: "Sneakers", gender: "Unisex", img: "https://images.unsplash.com/photo-1463100099107-aa0980c362e6?w=600&q=80" },
  { id: 8, name: "Chunky Dad Sneakers", tag: "Streetwear", price: 240, category: "Sneakers", gender: "Unisex", img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=80" },
];

const categories = ["All", "Slides", "Sneakers", "Sandals"];
const genders = ["All", "Men", "Women", "Unisex"];

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeGender, setActiveGender] = useState("All");
  const [sort, setSort] = useState("default");

  let filtered = products.filter(p =>
    (activeCategory === "All" || p.category === activeCategory) &&
    (activeGender === "All" || p.gender === activeGender || p.gender === "Unisex")
  );
  if (sort === "low") filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sort === "high") filtered = [...filtered].sort((a, b) => b.price - a.price);

  return (
    <div style={{ paddingTop: 100, minHeight: "100vh", background: "var(--bg)" }}>
      <div style={{ padding: "40px 40px 0", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="section-label" style={{ marginBottom: 8 }}>Catalogue</div>
          <h1 className="font-display" style={{ fontSize: "clamp(40px, 6vw, 80px)", marginBottom: 32, color: "var(--text-primary)" }}>ALL STYLES</h1>
          <div style={{ display: "flex", gap: 40, alignItems: "center", flexWrap: "wrap", paddingBottom: 24 }}>
            <div style={{ display: "flex", gap: 8 }}>
              {categories.map(cat => (
                <button key={cat} onClick={() => setActiveCategory(cat)} style={{
                  fontFamily: "Syne", fontSize: 11, fontWeight: 700, letterSpacing: "0.12em",
                  textTransform: "uppercase", padding: "8px 18px",
                  background: activeCategory === cat ? "var(--accent)" : "transparent",
                  color: activeCategory === cat ? "#f5f0e8" : "var(--text-muted)",
                  border: `1px solid ${activeCategory === cat ? "var(--accent)" : "var(--border)"}`,
                  cursor: "pointer", transition: "all 0.2s",
                }}>{cat}</button>
              ))}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              {genders.map(g => (
                <button key={g} onClick={() => setActiveGender(g)} style={{
                  fontFamily: "Syne", fontSize: 11, fontWeight: 600, letterSpacing: "0.1em",
                  textTransform: "uppercase", padding: "7px 14px", background: "transparent",
                  color: activeGender === g ? "var(--text-primary)" : "var(--text-muted)",
                  border: "none", borderBottom: `2px solid ${activeGender === g ? "var(--accent)" : "transparent"}`,
                  cursor: "pointer", transition: "all 0.2s",
                }}>{g}</button>
              ))}
            </div>
            <select value={sort} onChange={e => setSort(e.target.value)} style={{ width: "auto", padding: "8px 16px", marginLeft: "auto" }}>
              <option value="default">Sort: Default</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      <div style={{ padding: "48px 40px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ marginBottom: 24, color: "var(--text-muted)", fontSize: 13, fontFamily: "Syne" }}>
          {filtered.length} {filtered.length === 1 ? "style" : "styles"} found
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: 24 }}>
          {filtered.map(product => (
            <Link key={product.id} href={`/shop/${product.id}`} style={{ textDecoration: "none" }} className="card-hover">
              <div>
                <div style={{
                  aspectRatio: "4/5", position: "relative", overflow: "hidden",
                  marginBottom: 14, border: "1px solid var(--border)",
                }}>
                  <Image
                    src={product.img}
                    alt={product.name}
                    fill
                    style={{ objectFit: "cover", transition: "transform 0.5s ease" }}
                    sizes="(max-width: 768px) 100vw, 280px"
                  />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.35) 0%, transparent 50%)", zIndex: 1 }} />
                  <div style={{ position: "absolute", top: 12, left: 12, zIndex: 2 }}>
                    <span className="tag" style={{ fontSize: 9 }}>{product.tag}</span>
                  </div>
                  <div style={{ position: "absolute", bottom: 12, right: 12, zIndex: 2 }}>
                    <span style={{ fontFamily: "Syne", fontSize: 10, color: "rgba(255,255,255,0.7)", letterSpacing: "0.1em" }}>{product.gender}</span>
                  </div>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div className="section-label" style={{ marginBottom: 3 }}>{product.category}</div>
                    <div className="font-heading" style={{ fontWeight: 700, fontSize: 14, color: "var(--text-primary)" }}>{product.name}</div>
                  </div>
                  <div className="font-heading" style={{ fontWeight: 800, color: "var(--accent)", fontSize: 16 }}>GHS {product.price}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <style>{`@media (max-width: 768px) { div[style*="padding: 40px"] { padding: 24px 20px 0 !important; } div[style*="padding: 48px"] { padding: 32px 20px !important; } }`}</style>
    </div>
  );
}
