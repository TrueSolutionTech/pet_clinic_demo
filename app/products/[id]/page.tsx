"use client"

import React, { useState, use } from "react"
import Link from "next/link"
import { useStore, Product } from "@/lib/store-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { toast } from "sonner"

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { products, addToCart, isLoaded } = useStore()
  const [quantity, setQuantity] = useState(1)

  // Find current product
  const product = products.find(p => p.id === id)

  // Related products (same category, excluding current product)
  const relatedProducts = product 
    ? products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3) 
    : []

  const handleAddToCart = () => {
    if (!product) return

    if (product.stock === 0) {
      toast.error("This radiator is currently out of stock.")
      return
    }

    if (quantity > product.stock) {
      toast.error(`Only ${product.stock} units available in stock.`)
      return
    }

    addToCart(product, quantity)
    toast.success(`${quantity} x ${product.name} added to cart.`, {
      action: {
        label: "View Cart",
        onClick: () => window.location.href = "/cart"
      }
    })
  }

  if (!isLoaded) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", fontFamily: "var(--sans)", color: "#777" }}>
        Loading product details...
      </div>
    )
  }

  if (!product) {
    return (
      <>
        <Header />
        <div className="container" style={{ textAlign: "center", padding: "100px 0" }}>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: "28px", marginBottom: "15px" }}>Radiator Assembly Not Found</h2>
          <p style={{ fontFamily: "var(--sans)", fontSize: "14px", color: "#666", marginBottom: "30px" }}>The product you are looking for does not exist or has been deleted.</p>
          <Link href="/products" className="btn">Return to Showroom</Link>
        </div>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <div className="container" style={{ marginTop: "50px" }}>
        {/* Breadcrumbs */}
        <div style={{ display: "flex", gap: "10px", fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", color: "#888", marginBottom: "30px", fontFamily: "var(--sans)" }}>
          <Link href="/" style={{ textDecoration: "none", color: "inherit" }}>Home</Link>
          <span>/</span>
          <Link href="/products" style={{ textDecoration: "none", color: "inherit" }}>Showroom</Link>
          <span>/</span>
          <Link href={`/products?category=${encodeURIComponent(product.category)}`} style={{ textDecoration: "none", color: "inherit" }}>{product.category}</Link>
          <span>/</span>
          <span style={{ color: "var(--black)", fontWeight: "500" }}>{product.sku}</span>
        </div>

        {/* Main Product Frame */}
        <div style={{ display: "flex", gap: "60px", flexWrap: "wrap", marginBottom: "80px" }}>
          {/* Left Column: Image */}
          <div style={{ flex: "1 1 500px", maxWidth: "600px" }}>
            <div style={{ width: "100%", height: "550px", overflow: "hidden", border: "1px solid #eee", backgroundColor: "#f9f9f9" }}>
              <img 
                src={product.image} 
                alt={product.name} 
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          </div>

          {/* Right Column: Information */}
          <div style={{ flex: "1 1 450px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              {/* Category pill */}
              <span style={{
                display: "inline-block",
                fontSize: "10px",
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                border: "1px solid var(--black)",
                padding: "4px 10px",
                marginBottom: "20px",
                fontFamily: "var(--sans)",
                fontWeight: "500"
              }}>
                {product.category}
              </span>

              {/* Title */}
              <h1 style={{
                fontFamily: "var(--serif)",
                fontSize: "26px",
                letterSpacing: "3px",
                textTransform: "uppercase",
                lineHeight: "1.3",
                marginBottom: "15px",
                fontWeight: "400"
              }}>
                {product.name}
              </h1>

              {/* Price */}
              <p style={{
                fontFamily: "var(--sans)",
                fontSize: "20px",
                color: "var(--black)",
                fontWeight: "500",
                marginBottom: "25px",
                borderBottom: "1px solid #f0f0f0",
                paddingBottom: "15px"
              }}>
                ${product.price.toLocaleString()}
              </p>

              {/* SKU & Stock */}
              <div style={{ display: "flex", gap: "30px", fontSize: "12px", fontFamily: "var(--sans)", color: "#666", marginBottom: "25px" }}>
                <span><strong>SKU:</strong> {product.sku}</span>
                <span>
                  <strong>Availability:</strong>{" "}
                  {product.stock > 0 ? (
                    <span style={{ color: "green" }}>In Stock ({product.stock} units)</span>
                  ) : (
                    <span style={{ color: "red", fontWeight: "600" }}>Out of Stock</span>
                  )}
                </span>
              </div>

              {/* Description */}
              <p style={{
                fontSize: "14px",
                color: "#555",
                lineHeight: "1.8",
                marginBottom: "35px",
                fontFamily: "var(--sans)"
              }}>
                {product.description}
              </p>

              {/* Add to Cart Actions */}
              {product.stock > 0 ? (
                <div style={{ display: "flex", gap: "20px", alignItems: "center", marginBottom: "35px" }}>
                  <div style={{ display: "flex", alignItems: "center", border: "1px solid #ccc" }}>
                    <button 
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      style={{ background: "none", border: "none", width: "40px", height: "45px", cursor: "pointer", fontSize: "16px" }}
                    >
                      -
                    </button>
                    <span style={{ width: "40px", textAlign: "center", fontSize: "14px", fontFamily: "var(--sans)" }}>{quantity}</span>
                    <button 
                      onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                      style={{ background: "none", border: "none", width: "40px", height: "45px", cursor: "pointer", fontSize: "16px" }}
                    >
                      +
                    </button>
                  </div>
                  <button 
                    onClick={handleAddToCart}
                    className="btn"
                    style={{ flex: 1, padding: "15px", textAlign: "center", fontSize: "12px" }}
                  >
                    Add to Cart
                  </button>
                </div>
              ) : (
                <div style={{ marginBottom: "35px" }}>
                  <Link 
                    href={`/contact?subject=Bespoke+Inquiry:+${encodeURIComponent(product.name)}&message=I+would+like+to+inquire+about+the+availability+and+lead+time+for+the+product:+${encodeURIComponent(product.name)}+(SKU:+${product.sku}).`}
                    className="btn" 
                    style={{ display: "block", textAlign: "center", backgroundColor: "transparent", color: "var(--black)", border: "1px solid var(--black)" }}
                  >
                    Request Lead Time Quote
                  </Link>
                </div>
              )}
            </div>

            {/* Support Message */}
            <div style={{ backgroundColor: "var(--grey-light)", padding: "20px", borderLeft: "2px solid #ccc", fontSize: "12px", color: "#666", lineHeight: "1.6" }}>
              <strong>Need a customized fitment check?</strong><br />
              Contact our workshop technicians to verify dimensions, pressure rating, or custom header plate layouts for your engine.
              <Link href="/contact" style={{ display: "block", marginTop: "8px", color: "var(--black)", fontWeight: "600", textDecoration: "underline" }}>Contact Workshop Support</Link>
            </div>
          </div>
        </div>

        {/* Specifications Tab */}
        <div style={{ marginBottom: "80px" }}>
          <h3 style={{ fontFamily: "var(--serif)", fontSize: "18px", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "20px", borderBottom: "1px solid var(--black)", paddingBottom: "10px" }}>
            Technical Specifications
          </h3>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px", fontFamily: "var(--sans)" }}>
              <tbody>
                <tr style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "12px 15px", fontWeight: "600", width: "250px", color: "#555" }}>Fitment Application</td>
                  <td style={{ padding: "12px 15px" }}>{product.fitment} (Fits: {product.modelFit})</td>
                </tr>
                <tr style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "12px 15px", fontWeight: "600", color: "#555" }}>Core Material</td>
                  <td style={{ padding: "12px 15px" }}>{product.material}</td>
                </tr>
                <tr style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "12px 15px", fontWeight: "600", color: "#555" }}>Tube Row Configuration</td>
                  <td style={{ padding: "12px 15px" }}>{product.rows > 0 ? `${product.rows} Row Assembly` : "N/A"}</td>
                </tr>
                <tr style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "12px 15px", fontWeight: "600", color: "#555" }}>Core Dimensions (H x W x T)</td>
                  <td style={{ padding: "12px 15px" }}>{product.dimensions}</td>
                </tr>
                <tr style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "12px 15px", fontWeight: "600", color: "#555" }}>Dry Weight</td>
                  <td style={{ padding: "12px 15px" }}>{product.weight}</td>
                </tr>
                <tr style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "12px 15px", fontWeight: "600", color: "#555" }}>Warranty Term</td>
                  <td style={{ padding: "12px 15px" }}>{product.warranty}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div style={{ marginBottom: "50px" }}>
            <h3 style={{ fontFamily: "var(--serif)", fontSize: "18px", letterSpacing: "2px", textTransform: "uppercase", textAlign: "center", marginBottom: "40px" }}>
              You May Also Require
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "30px" }}>
              {relatedProducts.map(rel => (
                <Link href={`/products/${rel.id}`} key={rel.id} style={{ textDecoration: "none", color: "inherit" }}>
                  <div className="product-card" style={{
                    padding: "15px",
                    border: "1px solid #f0f0f0",
                    textAlign: "center",
                    backgroundColor: "var(--white)"
                  }}>
                    <div style={{ width: "100%", height: "280px", overflow: "hidden", marginBottom: "15px", backgroundColor: "#fcfcfc" }}>
                      <img src={rel.image} alt={rel.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </div>
                    <h4 style={{ fontFamily: "var(--serif)", fontSize: "13px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "6px", minHeight: "36px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {rel.name}
                    </h4>
                    <p style={{ fontSize: "13px", fontFamily: "var(--sans)", color: "#888" }}>
                      ${rel.price.toLocaleString()}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  )
}
