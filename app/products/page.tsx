"use client"

import React, { useState, useEffect, Suspense } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useStore, Product } from "@/lib/store-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { toast } from "sonner"

function ProductsContent() {
  const { products, categories, wishlist, toggleWishlist, isInWishlist, isLoaded, addToCart } = useStore()
  const searchParams = useSearchParams()

  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedBrand, setSelectedBrand] = useState("all")
  const [selectedUse, setSelectedUse] = useState("all")
  const [minRating, setMinRating] = useState<number>(0)
  const [maxPrice, setMaxPrice] = useState<number>(20000)
  const [sortBy, setSortBy] = useState("default")
  const [wishlistOnly, setWishlistOnly] = useState(false)
  const [isFiltersOpen, setIsFiltersOpen] = useState(false)

  // URL search query synchronization
  useEffect(() => {
    const search = searchParams.get("search")
    const category = searchParams.get("category")
    const isWishlist = searchParams.get("wishlist") === "true"

    if (search) setSearchQuery(search)
    if (category) setSelectedCategory(category)
    setWishlistOnly(isWishlist)
  }, [searchParams])

  // Core filters list
  const brands = Array.from(new Set(products.map(p => p.brand).filter(Boolean)))
  const uses = Array.from(new Set(products.map(p => p.intendedUse).filter(Boolean)))

  // Filter logic
  const filteredProducts = products.filter(product => {
    const matchesSearch = 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.intendedUse.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory
    const matchesBrand = selectedBrand === "all" || product.brand === selectedBrand
    const matchesUse = selectedUse === "all" || product.intendedUse === selectedUse
    const matchesRating = product.rating >= minRating
    const matchesPrice = product.price <= maxPrice
    const matchesWishlist = !wishlistOnly || wishlist.includes(product.id)

    return matchesSearch && matchesCategory && matchesBrand && matchesUse && matchesRating && matchesPrice && matchesWishlist
  })

  // Sorting logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price
    if (sortBy === "price-high") return b.price - a.price
    if (sortBy === "rating-high") return b.rating - a.rating
    if (sortBy === "name-asc") return a.name.localeCompare(b.name)
    if (sortBy === "name-desc") return b.name.localeCompare(a.name)
    return 0 // default sorting (original sequence)
  })

  if (!isLoaded) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", fontFamily: "var(--sans)", color: "#777" }}>
        Loading equipment catalog...
      </div>
    )
  }

  // Draw star ratings helper
  const renderStars = (rating: number) => {
    const stars = []
    const floor = Math.floor(rating)
    for (let i = 1; i <= 5; i++) {
      if (i <= floor) {
        stars.push(<span key={i} style={{ color: "var(--accent)", fontSize: "12px" }}>★</span>)
      } else {
        stars.push(<span key={i} style={{ color: "#444", fontSize: "12px" }}>☆</span>)
      }
    }
    return <span style={{ display: "flex", gap: "2px" }}>{stars}</span>
  }

  return (
    <div className="container" style={{ marginTop: "40px", minHeight: "65vh" }}>
      {/* Header Title */}
      <div className="section-title" style={{ marginBottom: "40px" }}>
        <h2>
          {wishlistOnly ? "My Wishlist Vault" : "Athletic Gear Showroom"}
        </h2>
        <p style={{ fontFamily: "var(--sans)", fontSize: "11px", color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "1.5px", marginTop: "10px" }}>
          {wishlistOnly 
            ? "Your saved selection of premium training & match equipment" 
            : "Browse our vault of professional-grade athletic products"
          }
        </p>
      </div>

      {/* Sticky Mobile Filter Trigger Button */}
      <div className="mobile-filter-trigger-container" style={{ display: "none", marginBottom: "25px" }}>
        <button 
          type="button"
          onClick={() => setIsFiltersOpen(true)}
          className="btn"
          style={{ width: "100%", height: "46px", display: "flex", gap: "8px", textTransform: "uppercase", letterSpacing: "1.5px", fontSize: "11px", fontWeight: "800" }}
        >
          Filters & Sort ({sortedProducts.length} items)
        </button>
      </div>

      <div style={{ display: "flex", gap: "40px", flexWrap: "wrap" }}>
        
        {/* Sidebar Filters (Hidden on Mobile) */}
        <aside className="desktop-filters-sidebar" style={{ flex: "1 1 280px", minWidth: "250px", borderRight: "1px solid var(--border)", paddingRight: "30px", paddingBottom: "30px" }}>
          {/* Active Filters / Reset */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "25px" }}>
            <h4 style={{ fontSize: "14px", textTransform: "uppercase", letterSpacing: "1.5px", color: "var(--foreground)" }}>Filters</h4>
            {(searchQuery || selectedCategory !== "all" || selectedBrand !== "all" || selectedUse !== "all" || minRating > 0 || maxPrice < 20000 || wishlistOnly) && (
              <button 
                onClick={() => {
                  setSearchQuery("")
                  setSelectedCategory("all")
                  setSelectedBrand("all")
                  setSelectedUse("all")
                  setMinRating(0)
                  setMaxPrice(20000)
                  setSortBy("default")
                  setWishlistOnly(false)
                  window.history.pushState({}, "", "/products")
                }}
                style={{ background: "none", border: "none", fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", color: "var(--primary)", cursor: "pointer", borderBottom: "1px solid var(--primary)", fontWeight: "700" }}
              >
                Reset All
              </button>
            )}
          </div>

          {/* Search box in sidebar */}
          <div style={{ marginBottom: "35px" }}>
            <label style={{ display: "block", fontSize: "10px", textTransform: "uppercase", letterSpacing: "1.5px", color: "var(--muted-foreground)", marginBottom: "8px", fontWeight: "700" }}>Keywords Search</label>
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="e.g. Willow, Shoes, Strike"
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid var(--border)",
                borderRadius: "4px",
                outline: "none",
                fontSize: "13px",
                fontFamily: "var(--sans)",
                backgroundColor: "var(--card)",
                color: "var(--foreground)"
              }}
            />
          </div>

          {/* Wishlist only toggle */}
          <div style={{ marginBottom: "35px" }}>
            <button
              onClick={() => setWishlistOnly(!wishlistOnly)}
              style={{
                width: "100%",
                padding: "10px",
                background: wishlistOnly ? "var(--primary)" : "var(--muted)",
                color: wishlistOnly ? "#ffffff" : "var(--foreground)",
                border: "1px solid var(--border)",
                borderRadius: "4px",
                fontSize: "11px",
                fontWeight: "700",
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                cursor: "pointer",
                transition: "all 0.3s ease"
              }}
            >
              {wishlistOnly ? "Showing Wishlist ♥" : "Filter by Wishlist ♡"}
            </button>
          </div>

          {/* Categories Filter */}
          <div style={{ marginBottom: "35px" }}>
            <h5 style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "12px", borderBottom: "1px solid var(--border)", paddingBottom: "5px", color: "var(--foreground)" }}>Discipline / Category</h5>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li style={{ marginBottom: "8px" }}>
                <button 
                  onClick={() => setSelectedCategory("all")}
                  style={{
                    background: "none",
                    border: "none",
                    fontSize: "12px",
                    cursor: "pointer",
                    fontFamily: "var(--sans)",
                    color: selectedCategory === "all" ? "var(--primary)" : "var(--muted-foreground)",
                    fontWeight: selectedCategory === "all" ? "700" : "500",
                    textAlign: "left"
                  }}
                >
                  All Disciplines
                </button>
              </li>
              {categories.map(cat => (
                <li key={cat.id} style={{ marginBottom: "8px" }}>
                  <button 
                    onClick={() => setSelectedCategory(cat.name)}
                    style={{
                      background: "none",
                      border: "none",
                      fontSize: "12px",
                      cursor: "pointer",
                      fontFamily: "var(--sans)",
                      color: selectedCategory === cat.name ? "var(--primary)" : "var(--muted-foreground)",
                      fontWeight: selectedCategory === cat.name ? "700" : "500",
                      textAlign: "left"
                    }}
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Brands Selection */}
          <div style={{ marginBottom: "35px" }}>
            <h5 style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "12px", borderBottom: "1px solid var(--border)", paddingBottom: "5px", color: "var(--foreground)" }}>Manufacturer Brand</h5>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li style={{ marginBottom: "8px" }}>
                <button 
                  onClick={() => setSelectedBrand("all")}
                  style={{
                    background: "none",
                    border: "none",
                    fontSize: "12px",
                    cursor: "pointer",
                    fontFamily: "var(--sans)",
                    color: selectedBrand === "all" ? "var(--primary)" : "var(--muted-foreground)",
                    fontWeight: selectedBrand === "all" ? "700" : "500"
                  }}
                >
                  All Brands
                </button>
              </li>
              {brands.map(brand => (
                <li key={brand} style={{ marginBottom: "8px" }}>
                  <button 
                    onClick={() => setSelectedBrand(brand)}
                    style={{
                      background: "none",
                      border: "none",
                      fontSize: "12px",
                      cursor: "pointer",
                      fontFamily: "var(--sans)",
                      color: selectedBrand === brand ? "var(--primary)" : "var(--muted-foreground)",
                      fontWeight: selectedBrand === brand ? "700" : "500",
                      textAlign: "left"
                    }}
                  >
                    {brand}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Intended Use filter */}
          <div style={{ marginBottom: "35px" }}>
            <h5 style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "12px", borderBottom: "1px solid var(--border)", paddingBottom: "5px", color: "var(--foreground)" }}>Intended Use</h5>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li style={{ marginBottom: "8px" }}>
                <button 
                  onClick={() => setSelectedUse("all")}
                  style={{
                    background: "none",
                    border: "none",
                    fontSize: "12px",
                    cursor: "pointer",
                    fontFamily: "var(--sans)",
                    color: selectedUse === "all" ? "var(--primary)" : "var(--muted-foreground)",
                    fontWeight: selectedUse === "all" ? "700" : "500"
                  }}
                >
                  All Intended Uses
                </button>
              </li>
              {uses.map(use => (
                <li key={use} style={{ marginBottom: "8px" }}>
                  <button 
                    onClick={() => setSelectedUse(use)}
                    style={{
                      background: "none",
                      border: "none",
                      fontSize: "12px",
                      cursor: "pointer",
                      fontFamily: "var(--sans)",
                      color: selectedUse === use ? "var(--primary)" : "var(--muted-foreground)",
                      fontWeight: selectedUse === use ? "700" : "500",
                      textAlign: "left"
                    }}
                  >
                    {use}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Price Range Filter Slider */}
          <div style={{ marginBottom: "35px" }}>
            <h5 style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "12px", borderBottom: "1px solid var(--border)", paddingBottom: "5px", color: "var(--foreground)" }}>Max Budget</h5>
            <div style={{ padding: "10px 0" }}>
              <input 
                type="range" 
                min="0" 
                max="20000" 
                step="500"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                style={{ width: "100%", accentColor: "var(--primary)", cursor: "pointer" }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "8px", fontSize: "11px", fontWeight: "600", fontFamily: "var(--sans)" }}>
                <span>₹0</span>
                <span style={{ color: "var(--primary)", fontSize: "12px" }}>Under ₹{maxPrice.toLocaleString()}</span>
                <span>₹20,000+</span>
              </div>
            </div>
          </div>

          {/* Rating filter */}
          <div>
            <h5 style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "12px", borderBottom: "1px solid var(--border)", paddingBottom: "5px", color: "var(--foreground)" }}>Minimum Rating</h5>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "8px" }}>
              {[4.8, 4.5, 0].map(stars => (
                <button
                  key={stars}
                  onClick={() => setMinRating(stars)}
                  style={{
                    background: "none",
                    border: "none",
                    textAlign: "left",
                    cursor: "pointer",
                    fontSize: "12px",
                    fontFamily: "var(--sans)",
                    fontWeight: minRating === stars ? "700" : "500",
                    color: minRating === stars ? "var(--primary)" : "var(--muted-foreground)",
                    display: "flex",
                    alignItems: "center",
                    gap: "5px"
                  }}
                >
                  {stars === 0 ? "Any Rating" : `${stars} ★ & Above`}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Catalog List */}
        <main style={{ flex: "3 1 600px" }}>
          {/* Top Sort / Stats Bar */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px", flexWrap: "wrap", gap: "15px" }}>
            <p style={{ fontSize: "13px", color: "var(--muted-foreground)", fontFamily: "var(--sans)", fontWeight: "500" }}>
              Showing {sortedProducts.length} athletes gear products
            </p>
            <div className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <label style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", color: "var(--muted-foreground)", fontWeight: "700" }}>Sort By</label>
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  border: "1px solid var(--border)",
                  borderRadius: "4px",
                  padding: "6px 12px",
                  fontSize: "12px",
                  fontFamily: "var(--sans)",
                  outline: "none",
                  backgroundColor: "var(--card)",
                  color: "var(--foreground)"
                }}
              >
                <option value="default">Default Vault Order</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating-high">Rating: Highest Rated</option>
                <option value="name-asc">Alphabetical: A to Z</option>
                <option value="name-desc">Alphabetical: Z to A</option>
              </select>
            </div>
          </div>

          {/* Products Grid */}
          {sortedProducts.length === 0 ? (
            <div style={{ textAlign: "center", padding: "80px 0", border: "2px dashed var(--border)", borderRadius: "8px" }}>
              <h4 style={{ fontSize: "18px", marginBottom: "10px", color: "var(--foreground)" }}>No products match your vault criteria.</h4>
              <p style={{ fontSize: "13px", color: "var(--muted-foreground)", fontFamily: "var(--sans)" }}>Try broadening your search keywords or resetting sidebar filters.</p>
              <button 
                onClick={() => {
                  setSearchQuery("")
                  setSelectedCategory("all")
                  setSelectedBrand("all")
                  setSelectedUse("all")
                  setMinRating(0)
                  setMaxPrice(20000)
                  setSortBy("default")
                  setWishlistOnly(false)
                  window.history.pushState({}, "", "/products")
                }}
                className="btn"
                style={{ marginTop: "25px", padding: "10px 24px", fontSize: "11px" }}
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {sortedProducts.map((product) => {
                const isWish = isInWishlist(product.id)
                return (
                  <div className="product-card" key={product.id}>
                    {/* Wishlist Icon */}
                    <button 
                      className="wishlist-btn" 
                      onClick={() => toggleWishlist(product.id)}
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
                            loading="lazy"
                          />
                          <div style={{
                            position: "absolute",
                            top: "10px",
                            left: "10px",
                            backgroundColor: "var(--black)",
                            color: "var(--white)",
                            fontSize: "8px",
                            fontWeight: "800",
                            textTransform: "uppercase",
                            padding: "3px 6px",
                            letterSpacing: "1px",
                            zIndex: 5
                          }}>
                            {product.brand}
                          </div>
                          {product.stock === 0 && (
                            <div style={{
                              position: "absolute",
                              inset: 0,
                              backgroundColor: "rgba(9,9,11,0.85)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: "14px",
                              fontWeight: "900",
                              textTransform: "uppercase",
                              letterSpacing: "2px",
                              color: "var(--primary)",
                              zIndex: 6
                            }}>
                              Sold Out
                            </div>
                          )}
                        </div>
                        <div className="product-info" style={{ textAlign: "center" }}>
                          <h3 style={{ fontSize: "14px", fontFamily: "var(--display)", minHeight: "40px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            {product.name}
                          </h3>
                          <div style={{ margin: "5px 0 8px", display: "flex", justifyContent: "center" }}>
                            {renderStars(product.rating)}
                          </div>
                          <p style={{ fontSize: "11px", color: "var(--muted-foreground)", marginBottom: "5px", textTransform: "uppercase", letterSpacing: "1px", fontFamily: "var(--sans)" }}>{product.intendedUse}</p>
                        </div>
                      </div>
                      <div style={{ textAlign: "center", marginTop: "15px" }}>
                        <p className="product-price" style={{ marginBottom: "12px" }}>
                          ₹{product.price.toLocaleString()}
                        </p>
                        
                        {/* Direct Add to Cart Action */}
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
          )}
        </main>
      </div>

      {/* Bottom Sheet Filter Panel for Mobile */}
      <div className={`bottom-sheet-overlay ${isFiltersOpen ? "open" : ""}`} onClick={() => setIsFiltersOpen(false)} />
      <div className={`bottom-sheet ${isFiltersOpen ? "open" : ""}`}>
        <div className="bottom-sheet-handle" onClick={() => setIsFiltersOpen(false)} />
        <div className="bottom-sheet-header">
          <h3 style={{ fontFamily: "var(--display)", fontSize: "16px", fontStyle: "italic", textTransform: "uppercase" }}>Filters & Sorting</h3>
          <button onClick={() => setIsFiltersOpen(false)} style={{ background: "none", border: "none", fontSize: "20px", cursor: "pointer", color: "var(--foreground)" }}>×</button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {/* Active Filter Stats */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "12px", color: "var(--muted-foreground)" }}>
              {sortedProducts.length} items matching
            </span>
            {(searchQuery || selectedCategory !== "all" || selectedBrand !== "all" || selectedUse !== "all" || minRating > 0 || maxPrice < 20000 || wishlistOnly) && (
              <button 
                onClick={() => {
                  setSearchQuery("")
                  setSelectedCategory("all")
                  setSelectedBrand("all")
                  setSelectedUse("all")
                  setMinRating(0)
                  setMaxPrice(20000)
                  setSortBy("default")
                  setWishlistOnly(false)
                }}
                style={{ background: "none", border: "none", fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", color: "var(--primary)", cursor: "pointer", fontWeight: "700" }}
              >
                Reset All
              </button>
            )}
          </div>

          {/* Sort selection */}
          <div>
            <label style={{ display: "block", fontSize: "10px", textTransform: "uppercase", letterSpacing: "1px", color: "var(--muted-foreground)", marginBottom: "8px", fontWeight: "700" }}>Sort By</label>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                width: "100%",
                border: "1px solid var(--border)",
                borderRadius: "4px",
                padding: "10px",
                fontSize: "13px",
                fontFamily: "var(--sans)",
                backgroundColor: "var(--background)",
                color: "var(--foreground)"
              }}
            >
              <option value="default">Default Vault Order</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating-high">Rating: Highest Rated</option>
              <option value="name-asc">Alphabetical: A to Z</option>
              <option value="name-desc">Alphabetical: Z to A</option>
            </select>
          </div>

          {/* Keyword Search */}
          <div>
            <label style={{ display: "block", fontSize: "10px", textTransform: "uppercase", letterSpacing: "1px", color: "var(--muted-foreground)", marginBottom: "8px", fontWeight: "700" }}>Search Keywords</label>
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="e.g. Willow, Shoes..."
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid var(--border)",
                borderRadius: "4px",
                outline: "none",
                fontSize: "13px",
                fontFamily: "var(--sans)",
                backgroundColor: "var(--background)",
                color: "var(--foreground)"
              }}
            />
          </div>

          {/* Wishlist filter button */}
          <div>
            <button
              onClick={() => setWishlistOnly(!wishlistOnly)}
              style={{
                width: "100%",
                padding: "10px",
                background: wishlistOnly ? "var(--primary)" : "var(--muted)",
                color: wishlistOnly ? "#ffffff" : "var(--foreground)",
                border: "1px solid var(--border)",
                borderRadius: "4px",
                fontSize: "11px",
                fontWeight: "700",
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                cursor: "pointer"
              }}
            >
              {wishlistOnly ? "Showing Saved ♥" : "Filter by Wishlist ♡"}
            </button>
          </div>

          {/* Categories Selector */}
          <div>
            <h5 style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px", color: "var(--foreground)" }}>Discipline</h5>
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
              <button 
                onClick={() => setSelectedCategory("all")}
                style={{
                  background: selectedCategory === "all" ? "var(--primary)" : "var(--muted)",
                  border: "1px solid var(--border)",
                  borderRadius: "4px",
                  padding: "6px 12px",
                  fontSize: "12px",
                  color: selectedCategory === "all" ? "#fff" : "var(--foreground)",
                  cursor: "pointer"
                }}
              >
                All
              </button>
              {categories.map(cat => (
                <button 
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.name)}
                  style={{
                    background: selectedCategory === cat.name ? "var(--primary)" : "var(--muted)",
                    border: "1px solid var(--border)",
                    borderRadius: "4px",
                    padding: "6px 12px",
                    fontSize: "12px",
                    color: selectedCategory === cat.name ? "#fff" : "var(--foreground)",
                    cursor: "pointer"
                  }}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Brands Selector */}
          <div>
            <h5 style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px", color: "var(--foreground)" }}>Manufacturer</h5>
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
              <button 
                onClick={() => setSelectedBrand("all")}
                style={{
                  background: selectedBrand === "all" ? "var(--primary)" : "var(--muted)",
                  border: "1px solid var(--border)",
                  borderRadius: "4px",
                  padding: "6px 12px",
                  fontSize: "12px",
                  color: selectedBrand === "all" ? "#fff" : "var(--foreground)",
                  cursor: "pointer"
                }}
              >
                All Brands
              </button>
              {brands.map(brand => (
                <button 
                  key={brand}
                  onClick={() => setSelectedBrand(brand)}
                  style={{
                    background: selectedBrand === brand ? "var(--primary)" : "var(--muted)",
                    border: "1px solid var(--border)",
                    borderRadius: "4px",
                    padding: "6px 12px",
                    fontSize: "12px",
                    color: selectedBrand === brand ? "#fff" : "var(--foreground)",
                    cursor: "pointer"
                  }}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div>
            <h5 style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px", color: "var(--foreground)" }}>Max Price</h5>
            <input 
              type="range" 
              min="0" 
              max="20000" 
              step="500"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              style={{ width: "100%", accentColor: "var(--primary)", cursor: "pointer" }}
            />
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "5px", fontSize: "11px" }}>
              <span>₹0</span>
              <span style={{ color: "var(--primary)", fontWeight: "700" }}>Under ₹{maxPrice.toLocaleString()}</span>
              <span>₹20k+</span>
            </div>
          </div>

          <button 
            type="button"
            onClick={() => setIsFiltersOpen(false)}
            className="btn"
            style={{ width: "100%", marginTop: "15px", height: "46px" }}
          >
            Apply & Close
          </button>
        </div>
      </div>
    </div>
  )
}

export default function ProductsPage() {
  return (
    <>
      <Header />
      <Suspense fallback={
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", fontFamily: "var(--sans)", color: "#777" }}>
          Loading products...
        </div>
      }>
        <ProductsContent />
      </Suspense>
      <Footer />
    </>
  )
}
