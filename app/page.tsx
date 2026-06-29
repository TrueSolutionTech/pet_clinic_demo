"use client"

import React from "react"
import Link from "next/link"
import { useStore } from "@/lib/store-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function Home() {
  const { products, websiteContent, isLoaded } = useStore()

  // Find featured products
  const featuredProducts = products.filter(p => p.featured).slice(0, 3)
  // If no featured products, display first 3
  const displayProducts = featuredProducts.length > 0 ? featuredProducts : products.slice(0, 3)

  if (!isLoaded) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", fontFamily: "var(--sans)", color: "#777" }}>
        Loading Babji Radiator Maison...
      </div>
    )
  }

  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="hero" style={{ height: "750px", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", marginBottom: "80px" }}>
        <img
          src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=2000" // Premium metal/forge texture representing radiator craftsman
          alt="Babji Radiator Workshop"
          className="hero-img"
          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: -1, filter: "brightness(0.75)" }}
        />
        <div className="hero-content reveal" style={{ textAlign: "center", backgroundColor: "rgba(255, 255, 255, 0.95)", padding: "60px 80px", maxWidth: "700px", boxShadow: "0 20px 40px rgba(0,0,0,0.15)" }}>
          <p style={{ fontSize: "11px", letterSpacing: "3px", textTransform: "uppercase", color: "var(--black)", marginBottom: "15px", fontWeight: "600" }}>
            {websiteContent.heroSubtitle}
          </p>
          <h1 style={{ fontSize: "36px", marginBottom: "20px", fontFamily: "var(--serif)", letterSpacing: "6px", lineHeight: "1.3" }}>
            {websiteContent.heroTitle}
          </h1>
          <p style={{ fontSize: "13px", lineHeight: "1.8", color: "#555", marginBottom: "30px" }}>
            {websiteContent.heroDescription}
          </p>
          <Link href="/products" className="btn" style={{ fontSize: "11px", letterSpacing: "2px" }}>
            Discover The Assemblies
          </Link>
        </div>
      </section>

      {/* Featured Collection Grid */}
      <div className="container" id="collection" style={{ marginTop: "40px" }}>
        <div className="section-title" style={{ textAlign: "center", marginBottom: "60px" }}>
          <h2 style={{ fontSize: "28px", letterSpacing: "4px", position: "relative", display: "inline-block", paddingBottom: "15px" }}>
            The Signature Series
          </h2>
          <p style={{ fontFamily: "var(--sans)", fontSize: "12px", color: "#666", textTransform: "uppercase", letterSpacing: "1px", marginTop: "10px" }}>
            High-Performance Copper-Brass Assemblies
          </p>
        </div>

        <div className="product-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "40px" }}>
          {displayProducts.map((product) => (
            <Link href={`/products/${product.id}`} key={product.id} style={{ textDecoration: "none", color: "inherit" }}>
              <div className="product-card" style={{
                position: "relative",
                padding: "20px",
                transition: "0.5s cubic-bezier(0.165, 0.84, 0.44, 1)",
                backgroundColor: "var(--white)",
                border: "1px solid #f0f0f0"
              }}>
                <div className="product-image-container" style={{ width: "100%", height: "380px", overflow: "hidden", marginBottom: "20px", position: "relative", backgroundColor: "#fcfcfc" }}>
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.8s" }}
                    className="product-img"
                  />
                  <div style={{
                    position: "absolute",
                    top: "15px",
                    left: "15px",
                    backgroundColor: "var(--black)",
                    color: "var(--white)",
                    fontSize: "9px",
                    textTransform: "uppercase",
                    padding: "4px 8px",
                    letterSpacing: "1px"
                  }}>
                    {product.fitment}
                  </div>
                </div>
                <div className="product-info" style={{ textAlign: "center" }}>
                  <h3 style={{ fontSize: "14px", letterSpacing: "2px", fontFamily: "var(--serif)", marginBottom: "8px", fontWeight: "400", textTransform: "uppercase", minHeight: "42px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {product.name}
                  </h3>
                  <p style={{ fontSize: "12px", color: "#888", marginBottom: "5px", textTransform: "uppercase", letterSpacing: "1px" }}>{product.material}</p>
                  <p className="product-price" style={{ fontSize: "14px", fontFamily: "var(--sans)", color: "var(--black)", fontWeight: "500" }}>
                    ${product.price.toLocaleString()}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        <div style={{ textAlign: "center", marginTop: "50px" }}>
          <Link href="/products" className="btn" style={{ background: "transparent", border: "1px solid var(--black)", color: "var(--black)", fontSize: "11px", letterSpacing: "2px" }}>
            View All Radiators
          </Link>
        </div>
      </div>

      {/* Story Section */}
      <section className="story-section" style={{ padding: "80px 0", backgroundColor: "#fafafa", marginTop: "100px" }}>
        <div className="container">
          <div className="feature-block" style={{ display: "flex", alignItems: "center", gap: "60px", flexWrap: "wrap" }}>
            <div className="feature-image" style={{ flex: "1 1 450px", height: "500px" }}>
              <img 
                src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=1200" // Metal lathe/welding workshop representation
                alt="Radiator Hand-Soldering Craftsmanship" 
                style={{ width: "100%", height: "100%", objectFit: "cover", border: "1px solid #ddd" }}
              />
            </div>
            <div className="feature-text" style={{ flex: "1 1 450px", padding: "20px" }}>
              <h2 style={{ fontSize: "30px", marginBottom: "25px", fontFamily: "var(--serif)", textTransform: "none", fontStyle: "italic", letterSpacing: "1px" }}>
                &quot;Quality is not an option; it is the core of our assembly.&quot;
              </h2>
              <p style={{ fontSize: "14px", color: "#555", lineHeight: "2", marginBottom: "30px" }}>
                Each Babji Radiator assembly is built using high-grade copper and brass, hand-soldered by master technicians with decades of specialized experience. Every unit is subjected to rigorous double-stage pressure testing (up to 40 PSI) to guarantee zero leakage and extreme durability under the heavy vibration of tractors and heavy commercial cargo vehicles.
              </p>
              <Link href="/about" className="btn" style={{ background: "transparent", color: "var(--black)", border: "1px solid var(--black)", fontSize: "11px", letterSpacing: "2px" }}>
                Our Heritage
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Bespoke Core Rebuilding Service */}
      <section style={{ padding: "100px 0", backgroundColor: "var(--white)" }}>
        <div className="container">
          <div className="feature-block" style={{ display: "flex", alignItems: "center", gap: "60px", flexWrap: "wrap", flexDirection: "row-reverse" }}>
            <div className="feature-image" style={{ flex: "1 1 450px", height: "500px" }}>
              <img 
                src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1200" // Close up mechanical core layout
                alt="Bespoke Radiator Custom Design" 
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <div className="feature-text" style={{ flex: "1 1 450px", padding: "20px" }}>
              <h2 style={{ fontSize: "28px", textTransform: "uppercase", letterSpacing: "3px", fontFamily: "var(--serif)", marginBottom: "25px", fontStyle: "normal" }}>
                Bespoke Rebuilding
              </h2>
              <p style={{ fontSize: "14px", color: "#555", lineHeight: "2", marginBottom: "30px" }}>
                Do you have a vintage farming tractor or an imported commercial flatbed truck with a hard-to-find cooling setup? Our custom engineering shop specializes in re-coring and tank reconstitution. We construct cooling assemblies to your exact custom drawing or physical template.
              </p>
              <Link href="/contact?subject=Bespoke+Radiator+Customization+Inquiry" className="btn" style={{ fontSize: "11px", letterSpacing: "2px" }}>
                Inquire Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
