"use client"

import React, { useState, use } from "react"
import Link from "next/link"
import { useStore, Product } from "@/lib/store-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { toast } from "sonner"
import { useRouter } from "next/navigation"

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { products, addToCart, wishlist, toggleWishlist, isLoaded } = useStore()
  const [quantity, setQuantity] = useState(1)
  const router = useRouter()

  // Find current product
  const product = products.find(p => p.id === id)

  // Initialize active gallery image
  const [activeImage, setActiveImage] = useState<string>("")

  // Set default active image once loaded
  React.useEffect(() => {
    if (product) {
      setActiveImage(product.image)
    }
  }, [product])

  // Related products (same category, excluding current product)
  const relatedProducts = product 
    ? products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3) 
    : []

  const handleAddToCart = () => {
    if (!product) return

    if (product.stock === 0) {
      toast.error("This equipment is currently out of stock.")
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
        onClick: () => router.push("/cart")
      }
    })
  }

  const handleBuyNow = () => {
    if (!product) return

    if (product.stock === 0) {
      toast.error("This equipment is currently out of stock.")
      return
    }

    addToCart(product, 1)
    router.push("/cart?checkout=true")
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
          <h2 style={{ fontSize: "28px", marginBottom: "15px" }}>Equipment Not Found</h2>
          <p style={{ fontFamily: "var(--sans)", fontSize: "14px", color: "var(--muted-foreground)", marginBottom: "30px" }}>The product you are looking for does not exist or has been deleted.</p>
          <Link href="/products" className="btn">Return to Showroom</Link>
        </div>
        <Footer />
      </>
    )
  }

  // Draw star ratings helper
  const renderStars = (rating: number, size = "14px") => {
    const stars = []
    const floor = Math.floor(rating)
    for (let i = 1; i <= 5; i++) {
      if (i <= floor) {
        stars.push(<span key={i} style={{ color: "var(--accent)", fontSize: size }}>★</span>)
      } else {
        stars.push(<span key={i} style={{ color: "#444", fontSize: size }}>☆</span>)
      }
    }
    return <span style={{ display: "flex", gap: "2px", alignItems: "center" }}>{stars}</span>
  }

  const isWish = wishlist.includes(product.id)

  // MOCK Gallery defaults if none specified
  const galleryImages = product.gallery && product.gallery.length > 0
    ? product.gallery
    : [product.image, "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=800", "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800"]

  // Mock review statistics
  const mockReviewSummary = {
    average: product.rating,
    total: product.reviews?.length || 8,
    distribution: [
      { stars: 5, percentage: 75 },
      { stars: 4, percentage: 20 },
      { stars: 3, percentage: 5 },
      { stars: 2, percentage: 0 },
      { stars: 1, percentage: 0 }
    ]
  }

  const defaultReviews = product.reviews || [
    { reviewer: "Marcus Aurelius", rating: 5, date: "2026-06-12", comment: "Absolutely elite construction. Hand-built perfection. Fits standard grip profiles seamlessly." },
    { reviewer: "Sarah J.", rating: 4, date: "2026-06-18", comment: "Highly resilient. Used it in 4 games already, minimal signs of wear. Top marks." },
    { reviewer: "David L.", rating: 5, date: "2026-07-02", comment: "Outstanding response. Apex makes the best products in the market hands down." }
  ]

  return (
    <>
      <Header />
      <div className="container detail-body-padding" style={{ marginTop: "40px" }}>
        {/* Breadcrumbs */}
        <div style={{ display: "flex", gap: "10px", fontSize: "11px", textTransform: "uppercase", letterSpacing: "1.5px", color: "var(--muted-foreground)", marginBottom: "30px", fontFamily: "var(--sans)", fontWeight: "600", flexWrap: "wrap" }}>
          <Link href="/" style={{ textDecoration: "none", color: "inherit" }}>Home</Link>
          <span>/</span>
          <Link href="/products" style={{ textDecoration: "none", color: "inherit" }}>Showroom</Link>
          <span>/</span>
          <Link href={`/products?category=${encodeURIComponent(product.category)}`} style={{ textDecoration: "none", color: "inherit" }}>{product.category}</Link>
          <span>/</span>
          <span style={{ color: "var(--primary)", fontWeight: "700" }}>{product.sku}</span>
        </div>

        {/* Main Product Details Grid */}
        <div style={{ display: "flex", gap: "30px", flexWrap: "wrap", marginBottom: "60px" }}>
          {/* Left Column: Image Gallery */}
          <div style={{ flex: "1 1 400px", maxWidth: "600px", width: "100%" }}>
            {/* Primary Viewport */}
            <div style={{ width: "100%", height: "450px", overflow: "hidden", border: "1px solid var(--border)", borderRadius: "8px", backgroundColor: "var(--card)", marginBottom: "15px", position: "relative" }}>
              <img 
                src={activeImage || product.image} 
                alt={product.name} 
                style={{ width: "100%", height: "100%", objectFit: "cover", transition: "all 0.5s ease" }}
              />
              {product.stock === 0 && (
                <div style={{
                  position: "absolute",
                  inset: 0,
                  backgroundColor: "rgba(9,9,11,0.85)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "24px",
                  fontWeight: "900",
                  textTransform: "uppercase",
                  letterSpacing: "3px",
                  color: "var(--primary)"
                }}>
                  Sold Out
                </div>
              )}
            </div>
            {/* Thumbnails list (scrolls horizontally on touch devices) */}
            <div style={{ display: "flex", gap: "12px", overflowX: "auto", paddingBottom: "8px", scrollbarWidth: "none" }}>
              {galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  style={{
                    flex: "0 0 80px",
                    height: "80px",
                    border: activeImage === img ? "2px solid var(--primary)" : "1px solid var(--border)",
                    borderRadius: "4px",
                    overflow: "hidden",
                    cursor: "pointer",
                    padding: 0,
                    backgroundColor: "var(--card)",
                    transition: "all 0.3s"
                  }}
                >
                  <img src={img} alt={`${product.name} shot ${idx}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Specifications & Actions */}
          <div style={{ flex: "1 1 400px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              {/* Brand and Category Pills */}
              <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "15px" }}>
                <span style={{
                  fontSize: "9px",
                  fontWeight: "800",
                  textTransform: "uppercase",
                  letterSpacing: "1.5px",
                  backgroundColor: "var(--primary)",
                  color: "#fff",
                  padding: "4px 10px",
                  borderRadius: "2px",
                  fontFamily: "var(--sans)"
                }}>
                  {product.brand}
                </span>
                <span style={{
                  fontSize: "9px",
                  fontWeight: "700",
                  textTransform: "uppercase",
                  letterSpacing: "1.5px",
                  border: "1px solid var(--border)",
                  color: "var(--foreground)",
                  padding: "3px 10px",
                  borderRadius: "2px",
                  fontFamily: "var(--sans)"
                }}>
                  {product.category}
                </span>
              </div>

              {/* Title */}
              <h1 style={{
                fontSize: "28px",
                lineHeight: "1.2",
                marginBottom: "12px",
                color: "var(--foreground)",
                fontStyle: "italic"
              }}>
                {product.name}
              </h1>

              {/* Ratings Summary */}
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "15px" }}>
                {renderStars(product.rating)}
                <span style={{ fontSize: "12px", color: "var(--muted-foreground)", fontFamily: "var(--sans)", fontWeight: "500" }}>
                  ({mockReviewSummary.total} reviews)
                </span>
              </div>

              {/* Price */}
              <p style={{
                fontSize: "24px",
                fontWeight: "900",
                color: "var(--primary)",
                marginBottom: "20px",
                borderBottom: "1px solid var(--border)",
                paddingBottom: "15px",
                fontFamily: "var(--display)"
              }}>
                ₹{product.price.toLocaleString()}
              </p>

              {/* SKU & Stock */}
              <div style={{ display: "flex", gap: "20px", fontSize: "12px", fontFamily: "var(--sans)", color: "var(--muted-foreground)", marginBottom: "20px", fontWeight: "500", flexWrap: "wrap" }}>
                <span><strong>SKU:</strong> {product.sku}</span>
                <span>
                  <strong>Inventory:</strong>{" "}
                  {product.stock > 0 ? (
                    <span style={{ color: "green" }}>In Stock ({product.stock} units)</span>
                  ) : (
                    <span style={{ color: "red", fontWeight: "700" }}>Out of Stock</span>
                  )}
                </span>
              </div>

              {/* Description */}
              <p style={{
                fontSize: "14px",
                color: "var(--muted-foreground)",
                lineHeight: "1.7",
                marginBottom: "25px",
                fontFamily: "var(--sans)"
              }}>
                {product.description}
              </p>

              {/* Add to Cart / Buy Now / Wishlist Actions (Desktop display mainly) */}
              {product.stock > 0 ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "15px", marginBottom: "25px" }}>
                  <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
                    {/* Quantity selectors */}
                    <div style={{ display: "flex", alignItems: "center", border: "1px solid var(--border)", borderRadius: "4px", height: "48px", backgroundColor: "var(--card)" }}>
                      <button 
                        onClick={() => setQuantity(q => Math.max(1, q - 1))}
                        style={{ background: "none", border: "none", width: "40px", height: "100%", cursor: "pointer", fontSize: "16px", color: "var(--foreground)", display: "flex", alignItems: "center", justifyContent: "center" }}
                      >
                        -
                      </button>
                      <span style={{ width: "40px", textAlign: "center", fontSize: "14px", fontWeight: "700", fontFamily: "var(--sans)", color: "var(--foreground)" }}>{quantity}</span>
                      <button 
                        onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                        style={{ background: "none", border: "none", width: "40px", height: "100%", cursor: "pointer", fontSize: "16px", color: "var(--foreground)", display: "flex", alignItems: "center", justifyContent: "center" }}
                      >
                        +
                      </button>
                    </div>

                    {/* Add to Cart button */}
                    <button 
                      onClick={handleAddToCart}
                      className="btn"
                      style={{ flex: 1, height: "48px", padding: 0 }}
                    >
                      Add to Bag
                    </button>

                    {/* Wishlist toggle */}
                    <button
                      onClick={() => {
                        toggleWishlist(product.id)
                        toast.success(isWish ? "Removed from wishlist." : "Added to wishlist.")
                      }}
                      style={{
                        height: "48px",
                        width: "48px",
                        border: "1px solid var(--border)",
                        borderRadius: "4px",
                        backgroundColor: isWish ? "var(--primary)" : "var(--card)",
                        color: isWish ? "#ffffff" : "var(--foreground)",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "18px",
                        transition: "all 0.3s"
                      }}
                      title="Save to Wishlist"
                    >
                      {isWish ? "♥" : "♡"}
                    </button>
                  </div>
                  
                  {/* Buy Now Button */}
                  <button 
                    onClick={handleBuyNow}
                    className="btn btn-secondary"
                    style={{ width: "100%", height: "48px", padding: 0, fontWeight: "800", textTransform: "uppercase" }}
                  >
                    ⚡ Buy It Now
                  </button>
                </div>
              ) : (
                <div style={{ marginBottom: "25px" }}>
                  <Link 
                    href={`/contact?subject=Bespoke+Inquiry:+${encodeURIComponent(product.name)}&message=I+would+like+to+inquire+about+the+availability+and+lead+time+for+the+product:+${encodeURIComponent(product.name)}+(SKU:+${product.sku}).`}
                    className="btn" 
                    style={{ display: "block", textAlign: "center", backgroundColor: "transparent", color: "var(--foreground)", border: "2px solid var(--foreground)" }}
                  >
                    Request Bulk Lead Time Quote
                  </Link>
                </div>
              )}
            </div>

            {/* Support Message */}
            <div style={{ backgroundColor: "var(--grey-light)", padding: "20px", borderLeft: "3px solid var(--primary)", borderEndEndRadius: "6px", borderTopRightRadius: "6px", fontSize: "12px", color: "var(--muted-foreground)", lineHeight: "1.6" }}>
              💡 <strong>Need a custom configuration?</strong><br />
              Apex Athletics specializes in professional team adjustments (custom willow grading, custom shoe fits, bulk sizes). Contact our engineering support page for tailored gear options.
              <Link href="/contact" style={{ display: "block", marginTop: "8px", color: "var(--primary)", fontWeight: "700", textDecoration: "underline" }}>Message Custom Fitting Office</Link>
            </div>
          </div>
        </div>

        {/* Specifications Tab */}
        <div style={{ marginBottom: "60px" }}>
          <h3 style={{ fontSize: "18px", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "20px", borderBottom: "2px solid var(--primary)", paddingBottom: "10px", color: "var(--foreground)", fontStyle: "italic" }}>
            Technical Specifications
          </h3>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px", fontFamily: "var(--sans)" }}>
              <tbody>
                <tr style={{ borderBottom: "1px solid var(--border)" }}>
                  <td style={{ padding: "14px 15px", fontWeight: "700", width: "220px", color: "var(--muted-foreground)" }}>Manufacturer Brand</td>
                  <td style={{ padding: "14px 15px", color: "var(--foreground)", fontWeight: "600" }}>{product.brand}</td>
                </tr>
                <tr style={{ borderBottom: "1px solid var(--border)" }}>
                  <td style={{ padding: "14px 15px", fontWeight: "700", color: "var(--muted-foreground)" }}>Intended Performance Level</td>
                  <td style={{ padding: "14px 15px", color: "var(--foreground)", fontWeight: "600" }}>{product.intendedUse}</td>
                </tr>
                <tr style={{ borderBottom: "1px solid var(--border)" }}>
                  <td style={{ padding: "14px 15px", fontWeight: "700", color: "var(--muted-foreground)" }}>Core Materials Used</td>
                  <td style={{ padding: "14px 15px", color: "var(--foreground)", fontWeight: "600" }}>{product.material}</td>
                </tr>
                <tr style={{ borderBottom: "1px solid var(--border)" }}>
                  <td style={{ padding: "14px 15px", fontWeight: "700", color: "var(--muted-foreground)" }}>Official Sizing</td>
                  <td style={{ padding: "14px 15px", color: "var(--foreground)", fontWeight: "600" }}>{product.dimensions}</td>
                </tr>
                <tr style={{ borderBottom: "1px solid var(--border)" }}>
                  <td style={{ padding: "14px 15px", fontWeight: "700", color: "var(--muted-foreground)" }}>Physical Weight</td>
                  <td style={{ padding: "14px 15px", color: "var(--foreground)", fontWeight: "600" }}>{product.weight}</td>
                </tr>
                <tr style={{ borderBottom: "1px solid var(--border)" }}>
                  <td style={{ padding: "14px 15px", fontWeight: "700", color: "var(--muted-foreground)" }}>Warranty Cover</td>
                  <td style={{ padding: "14px 15px", color: "var(--foreground)", fontWeight: "600" }}>{product.warranty}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Reviews Section */}
        <div style={{ marginBottom: "60px" }}>
          <h3 style={{ fontSize: "18px", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "30px", borderBottom: "2px solid var(--primary)", paddingBottom: "10px", color: "var(--foreground)", fontStyle: "italic" }}>
            Customer Feedback & Reviews
          </h3>
          <div style={{ display: "flex", gap: "30px", flexWrap: "wrap", marginBottom: "35px" }}>
            {/* Left Block: Star Averages */}
            <div style={{ flex: "1 1 180px", padding: "20px", border: "1px solid var(--border)", borderRadius: "8px", backgroundColor: "var(--card)", textAlign: "center" }}>
              <h4 style={{ fontSize: "44px", color: "var(--foreground)", marginBottom: "5px", fontFamily: "var(--display)" }}>{product.rating}</h4>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: "10px" }}>{renderStars(product.rating, "18px")}</div>
              <p style={{ fontSize: "12px", color: "var(--muted-foreground)", fontFamily: "var(--sans)" }}>Based on {mockReviewSummary.total} reviews</p>
            </div>
            {/* Right Block: Star distribution progress bars */}
            <div style={{ flex: "2 1 350px", display: "flex", flexDirection: "column", gap: "10px" }}>
              {mockReviewSummary.distribution.map(dist => (
                <div key={dist.stars} style={{ display: "flex", alignItems: "center", gap: "15px", fontSize: "12px", fontFamily: "var(--sans)", fontWeight: "600" }}>
                  <span style={{ width: "50px", color: "var(--foreground)" }}>{dist.stars} Star</span>
                  {/* Progress bar wrap */}
                  <div style={{ flex: 1, height: "10px", backgroundColor: "var(--muted)", borderRadius: "5px", overflow: "hidden" }}>
                    <div style={{ width: `${dist.percentage}%`, height: "100%", backgroundColor: "var(--primary)" }} />
                  </div>
                  <span style={{ width: "40px", textAlign: "right", color: "var(--muted-foreground)" }}>{dist.percentage}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Commentary List */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {defaultReviews.map((rev, idx) => (
              <div key={idx} style={{ padding: "20px", border: "1px solid var(--border)", borderRadius: "6px", backgroundColor: "var(--card)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", flexWrap: "wrap", gap: "10px" }}>
                  <div>
                    <h5 style={{ fontSize: "14px", color: "var(--foreground)", marginBottom: "3px" }}>{rev.reviewer}</h5>
                    {renderStars(rev.rating)}
                  </div>
                  <span style={{ fontSize: "11px", color: "var(--muted-foreground)", fontFamily: "var(--sans)" }}>{rev.date}</span>
                </div>
                <p style={{ fontSize: "13px", color: "var(--muted-foreground)", fontFamily: "var(--sans)", lineHeight: "1.6" }}>{rev.comment}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div style={{ marginBottom: "50px" }}>
            <h3 style={{ fontSize: "18px", letterSpacing: "1.5px", textTransform: "uppercase", textAlign: "center", marginBottom: "40px", fontStyle: "italic" }}>
              Related Gear You May Need
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "30px" }}>
              {relatedProducts.map(rel => (
                <Link href={`/products/${rel.id}`} key={rel.id} style={{ textDecoration: "none", color: "inherit" }}>
                  <div className="product-card" style={{ textAlign: "center" }}>
                    <div style={{ width: "100%", height: "240px", overflow: "hidden", marginBottom: "15px", borderRadius: "6px" }}>
                      <img src={rel.image} alt={rel.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </div>
                    <h4 style={{ fontSize: "14px", fontFamily: "var(--display)", minHeight: "36px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {rel.name}
                    </h4>
                    <div style={{ margin: "5px 0", display: "flex", justifyContent: "center" }}>
                      {renderStars(rel.rating)}
                    </div>
                    <p style={{ fontSize: "14px", fontWeight: "800", color: "var(--primary)", marginTop: "5px" }}>
                      ₹{rel.price.toLocaleString()}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Sticky Bottom Actions Bar for mobile viewports */}
      {product.stock > 0 && (
        <div className="sticky-detail-bar">
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "9px", color: "var(--muted-foreground)", textTransform: "uppercase", fontWeight: "800", letterSpacing: "0.5px" }}>Price</span>
            <span style={{ fontSize: "18px", fontWeight: "900", color: "var(--primary)", fontFamily: "var(--display)" }}>₹{product.price.toLocaleString()}</span>
          </div>
          <div style={{ display: "flex", gap: "10px", flex: 1, justifyContent: "flex-end" }}>
            <button 
              type="button"
              onClick={handleAddToCart}
              className="btn btn-secondary"
              style={{ height: "44px", flex: 1, padding: 0, fontSize: "10px", fontWeight: "800" }}
            >
              Add to Bag
            </button>
            <button 
              type="button"
              onClick={handleBuyNow}
              className="btn"
              style={{ height: "44px", flex: 1, padding: 0, fontSize: "10px", fontWeight: "800" }}
            >
              Buy Now
            </button>
          </div>
        </div>
      )}

      <Footer />
    </>
  )
}
