"use client"

import React from "react"
import Link from "next/link"
import { useStore } from "@/lib/store-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { toast } from "sonner"

export default function Home() {
  const { products, categories, websiteContent, toggleWishlist, isInWishlist, isLoaded, addToCart } = useStore()

  // Find featured products
  const featuredProducts = products.filter(p => p.featured).slice(0, 4)
  const displayProducts = featuredProducts.length > 0 ? featuredProducts : products.slice(0, 4)

  if (!isLoaded) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", fontFamily: "var(--sans)", color: "#777" }}>
        Loading Apex Athletics Vault...
      </div>
    )
  }

  // Draw star ratings helper
  const renderStars = (rating: number) => {
    const stars = []
    const floor = Math.floor(rating)
    for (let i = 1; i <= 5; i++) {
      if (i <= floor) {
        stars.push(<span key={i} style={{ color: "var(--accent)", fontSize: "14px" }}>★</span>)
      } else if (i - 0.5 <= rating) {
        stars.push(<span key={i} style={{ color: "var(--accent)", fontSize: "14px" }}>★</span>) 
      } else {
        stars.push(<span key={i} style={{ color: "#444", fontSize: "14px" }}>☆</span>)
      }
    }
    return <span style={{ display: "flex", gap: "2px", justifyContent: "center" }}>{stars} <span style={{ fontSize: "11px", color: "var(--muted-foreground)", marginLeft: "5px", fontFamily: "var(--sans)" }}>({rating})</span></span>
  }

  return (
    <>
      <Header />

      {/* Hero Banner Section */}
      <section className="hero">
        <img
          src="https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=2000" 
          alt="Apex Athletics Run Track"
          className="hero-img"
        />
        <div className="hero-content reveal">
          <p className="subtitle">
            {websiteContent.heroSubtitle}
          </p>
          <h1 style={{ fontFamily: "var(--display)", letterSpacing: "1px" }}>
            {websiteContent.heroTitle}
          </h1>
          <p style={{ fontSize: "14px", lineHeight: "1.8", color: "#e4e4e7", marginBottom: "35px", maxWidth: "600px", margin: "0 auto 30px", fontFamily: "var(--sans)" }}>
            {websiteContent.heroDescription}
          </p>
          <Link href="/products" className="btn">
            Explore Equipment Vault
          </Link>
        </div>
      </section>

      {/* Featured Categories Section */}
      <div className="container" style={{ marginTop: "60px" }}>
        <div className="section-title">
          <h2>Featured Disciplines</h2>
          <p style={{ fontFamily: "var(--sans)", fontSize: "12px", color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "1.5px", marginTop: "10px" }}>
            Select your discipline for engineered gear support
          </p>
        </div>

        {/* Category Grid / Slider on Mobile */}
        <div className="mobile-category-slider" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "25px", marginBottom: "80px" }}>
          {categories.map((cat, idx) => {
            // Category images mapping with local assets for Football and Cricket
            const catImages: Record<string, string> = {
              "Football": "/football.webp",
              "Cricket": "/cricket.webp",
              "Gym & Fitness": "https://images.unsplash.com/photo-1586401100295-7a8096fd231a?q=80&w=600",
              "Running": "https://images.unsplash.com/photo-1486218119243-13883505764c?q=80&w=600",
              "Basketball": "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=600"
            }

            return (
              <Link href={`/products?category=${encodeURIComponent(cat.name)}`} key={cat.id} style={{ textDecoration: "none", color: "inherit" }} className="mobile-category-item">
                <div className="product-card" style={{ padding: "10px", height: "300px", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
                  <img 
                    src={catImages[cat.name] || "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=600"} 
                    alt={cat.name} 
                    loading="lazy"
                    style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 1, filter: "brightness(0.65)", transition: "transform 0.5s ease" }}
                  />
                  <div style={{ zIndex: 2, position: "relative", padding: "15px", background: "linear-gradient(to top, rgba(0,0,0,0.9), transparent)" }}>
                    <h3 style={{ fontSize: "20px", color: "#ffffff", letterSpacing: "1px", fontStyle: "italic", marginBottom: "5px" }}>
                      {cat.name}
                    </h3>
                    <p style={{ fontSize: "10px", color: "#d4d4d8", fontFamily: "var(--sans)", lineHeight: "1.4" }}>
                      {cat.description}
                    </p>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>

      {/* Trending / Featured Products Section */}
      <div className="container" id="trending" style={{ marginTop: "40px" }}>
        <div className="section-title">
          <h2>Trending Gear</h2>
          <p style={{ fontFamily: "var(--sans)", fontSize: "12px", color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "1.5px", marginTop: "10px" }}>
            The absolute standard in training & competition
          </p>
        </div>

        {/* Product Cards */}
        <div className="product-grid">
          {displayProducts.map((product) => {
            const isWish = isInWishlist(product.id)
            return (
              <div className="product-card" key={product.id}>
                {/* Wishlist Button Toggle */}
                <button 
                  className="wishlist-btn" 
                  onClick={() => {
                    toggleWishlist(product.id)
                  }}
                  title={isWish ? "Remove from wishlist" : "Add to wishlist"}
                  style={{ color: isWish ? "var(--primary)" : "#ffffff" }}
                >
                  {isWish ? "♥" : "♡"}
                </button>

                <Link href={`/products/${product.id}`} style={{ textDecoration: "none", color: "inherit", display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between" }}>
                  <div>
                    <div className="product-image-container">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="product-img"
                        loading="lazy"
                      />
                      <div style={{
                        position: "absolute",
                        top: "15px",
                        left: "15px",
                        backgroundColor: "var(--primary)",
                        color: "#ffffff",
                        fontSize: "9px",
                        fontWeight: "800",
                        textTransform: "uppercase",
                        padding: "4px 8px",
                        borderRadius: "2px",
                        letterSpacing: "1px",
                        zIndex: 5
                      }}>
                        {product.brand}
                      </div>
                    </div>
                    <div className="product-info" style={{ textAlign: "center" }}>
                      <h3 style={{ fontSize: "16px", fontFamily: "var(--display)", minHeight: "45px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        {product.name}
                      </h3>
                      <div style={{ margin: "5px 0 10px" }}>
                        {renderStars(product.rating)}
                      </div>
                      <p style={{ fontSize: "12px", color: "var(--muted-foreground)", marginBottom: "10px", textTransform: "uppercase", letterSpacing: "1px", fontFamily: "var(--sans)" }}>
                        {product.intendedUse}
                      </p>
                    </div>
                  </div>
                  <div style={{ textAlign: "center", marginTop: "auto" }}>
                    <p className="product-price" style={{ marginBottom: "15px" }}>
                      ₹{product.price.toLocaleString()}
                    </p>
                    
                    {/* Add to Cart button */}
                    <button
                      className="card-add-to-cart-btn"
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        addToCart(product, 1)
                        toast.success(`${product.name} added to cart.`)
                      }}
                      style={{ minHeight: "44px" }}
                    >
                      Add to Cart
                    </button>
                  </div>
                </Link>
              </div>
            )
          })}
        </div>
        
        <div style={{ textAlign: "center", marginTop: "50px" }}>
          <Link href="/products" className="btn btn-secondary">
            View All Equipment Vault
          </Link>
        </div>
      </div>

      {/* Brand Technology / Materials Section */}
      <section style={{ backgroundColor: "var(--grey-light)", marginTop: "100px" }}>
        <div className="container">
          <div className="feature-block">
            <div className="feature-image">
              <img 
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200" 
                alt="Elite Performance Tech Materials" 
                loading="lazy"
              />
            </div>
            <div className="feature-text">
              <h2>Carbon Plated Propulsion</h2>
              <p>
                Our flagship road racing footwear is fitted with military-grade carbon fiber composite sheets mapped exactly to foot curvature. Combined with PEBA energy-return cushioning foams, our footwear stores kinetic impact energy and releases it at toe-off, springing you forward for a 4% performance reduction in cardiac and calf exhaustion.
              </p>
              <Link href="/about" className="btn btn-secondary">
                Our Tech Specs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Team Customization section */}
      <section style={{ backgroundColor: "var(--background)" }}>
        <div className="container">
          <div className="feature-block" style={{ flexDirection: "row-reverse" }}>
            <div className="feature-image">
              <img 
                src="https://images.unsplash.com/photo-1531415080290-bc98545ab3ef?q=80&w=1200" 
                alt="Bespoke Athletic Gear Specifications" 
                loading="lazy"
              />
            </div>
            <div className="feature-text">
              <h2>Bespoke Team Fitment</h2>
              <p>
                Do you lead a club academy, varsity squad, or training franchise? Apex Athletics runs an in-house custom carving and sizing shop. We manufacture bats custom-tailored to handle weight preferences, stitch custom grip arrangements, and deliver bulk gear bundles with club emblem decals. Get professional specifications crafted directly for your roster.
              </p>
              <Link href="/contact?subject=Bespoke+Team+Customization+Inquiry" className="btn">
                Initiate Team Request
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

