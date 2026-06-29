"use client"

import React, { useState, useEffect, Suspense } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useStore, Product } from "@/lib/store-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

function ProductsContent() {
  const { products, categories, isLoaded } = useStore()
  const searchParams = useSearchParams()

  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedFitment, setSelectedFitment] = useState("all")
  const [selectedMaterial, setSelectedMaterial] = useState("all")
  const [sortBy, setSortBy] = useState("default")

  // URL search query synchronization
  useEffect(() => {
    const search = searchParams.get("search")
    const category = searchParams.get("category")

    if (search) setSearchQuery(search)
    if (category) setSelectedCategory(category)
  }, [searchParams])

  // Core filters list
  const materials = Array.from(new Set(products.map(p => p.material).filter(Boolean)))

  // Filter logic
  const filteredProducts = products.filter(product => {
    const matchesSearch = 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.modelFit.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory
    const matchesFitment = selectedFitment === "all" || product.fitment === selectedFitment
    const matchesMaterial = selectedMaterial === "all" || product.material === selectedMaterial

    return matchesSearch && matchesCategory && matchesFitment && matchesMaterial
  })

  // Sorting logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price
    if (sortBy === "price-high") return b.price - a.price
    if (sortBy === "name-asc") return a.name.localeCompare(b.name)
    if (sortBy === "name-desc") return b.name.localeCompare(a.name)
    return 0 // default sorting (original sequence)
  })

  if (!isLoaded) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", fontFamily: "var(--sans)", color: "#777" }}>
        Loading catalog...
      </div>
    )
  }

  return (
    <div className="container" style={{ marginTop: "40px", minHeight: "60vh" }}>
      {/* Header Title */}
      <div className="section-title" style={{ textAlign: "center", marginBottom: "50px" }}>
        <h2 style={{ fontSize: "28px", letterSpacing: "4px" }}>Product Showroom</h2>
        <p style={{ fontFamily: "var(--sans)", fontSize: "11px", color: "#777", textTransform: "uppercase", letterSpacing: "1px", marginTop: "10px" }}>
          Browse our collection of heavy-duty radiator assemblies & cores
        </p>
      </div>

      <div style={{ display: "flex", gap: "40px", flexWrap: "wrap" }}>
        {/* Sidebar Filters */}
        <aside style={{ flex: "1 1 250px", minWidth: "220px", borderRight: "1px solid #eee", paddingRight: "30px" }}>
          {/* Active Filters / Reset */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "25px" }}>
            <h4 style={{ fontFamily: "var(--serif)", fontSize: "14px", textTransform: "uppercase", letterSpacing: "2px" }}>Filters</h4>
            {(searchQuery || selectedCategory !== "all" || selectedFitment !== "all" || selectedMaterial !== "all") && (
              <button 
                onClick={() => {
                  setSearchQuery("")
                  setSelectedCategory("all")
                  setSelectedFitment("all")
                  setSelectedMaterial("all")
                  setSortBy("default")
                }}
                style={{ background: "none", border: "none", fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", color: "#999", cursor: "pointer", borderBottom: "1px solid #ccc" }}
              >
                Clear All
              </button>
            )}
          </div>

          {/* Search box in sidebar */}
          <div style={{ marginBottom: "30px" }}>
            <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", color: "#777", marginBottom: "8px", fontWeight: "600" }}>Search Keywords</label>
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="e.g., Tata, John Deere"
              style={{
                width: "100%",
                padding: "8px 10px",
                border: "1px solid #ddd",
                outline: "none",
                fontSize: "13px",
                fontFamily: "var(--sans)"
              }}
            />
          </div>

          {/* Categories Filter */}
          <div style={{ marginBottom: "30px" }}>
            <h5 style={{ fontFamily: "var(--serif)", fontSize: "12px", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "12px", borderBottom: "1px solid #f0f0f0", paddingBottom: "5px" }}>Category</h5>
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
                    color: selectedCategory === "all" ? "var(--black)" : "#777",
                    fontWeight: selectedCategory === "all" ? "600" : "normal",
                    textAlign: "left"
                  }}
                >
                  All Categories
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
                      color: selectedCategory === cat.name ? "var(--black)" : "#777",
                      fontWeight: selectedCategory === cat.name ? "600" : "normal",
                      textAlign: "left"
                    }}
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Fitment Application */}
          <div style={{ marginBottom: "30px" }}>
            <h5 style={{ fontFamily: "var(--serif)", fontSize: "12px", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "12px", borderBottom: "1px solid #f0f0f0", paddingBottom: "5px" }}>Fitment Application</h5>
            <ul style={{ listStyle: "none", padding: 0 }}>
              {["all", "Tractor", "Truck", "Other"].map(fit => (
                <li key={fit} style={{ marginBottom: "8px" }}>
                  <button 
                    onClick={() => setSelectedFitment(fit)}
                    style={{
                      background: "none",
                      border: "none",
                      fontSize: "12px",
                      cursor: "pointer",
                      fontFamily: "var(--sans)",
                      color: selectedFitment === fit ? "var(--black)" : "#777",
                      fontWeight: selectedFitment === fit ? "600" : "normal",
                      textTransform: "capitalize"
                    }}
                  >
                    {fit === "all" ? "All Fitments" : `${fit} Assembly`}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Material selection */}
          <div style={{ marginBottom: "30px" }}>
            <h5 style={{ fontFamily: "var(--serif)", fontSize: "12px", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "12px", borderBottom: "1px solid #f0f0f0", paddingBottom: "5px" }}>Core Material</h5>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li style={{ marginBottom: "8px" }}>
                <button 
                  onClick={() => setSelectedMaterial("all")}
                  style={{
                    background: "none",
                    border: "none",
                    fontSize: "12px",
                    cursor: "pointer",
                    fontFamily: "var(--sans)",
                    color: selectedMaterial === "all" ? "var(--black)" : "#777",
                    fontWeight: selectedMaterial === "all" ? "600" : "normal"
                  }}
                >
                  All Materials
                </button>
              </li>
              {materials.map(mat => (
                <li key={mat} style={{ marginBottom: "8px" }}>
                  <button 
                    onClick={() => setSelectedMaterial(mat)}
                    style={{
                      background: "none",
                      border: "none",
                      fontSize: "12px",
                      cursor: "pointer",
                      fontFamily: "var(--sans)",
                      color: selectedMaterial === mat ? "var(--black)" : "#777",
                      fontWeight: selectedMaterial === mat ? "600" : "normal",
                      textAlign: "left"
                    }}
                  >
                    {mat}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Catalog List */}
        <main style={{ flex: "3 1 600px" }}>
          {/* Top Sort / Stats Bar */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px", flexWrap: "wrap", gap: "15px" }}>
            <p style={{ fontSize: "12px", color: "#666", fontFamily: "var(--sans)" }}>
              Showing {sortedProducts.length} results
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <label style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", color: "#777" }}>Sort By</label>
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  border: "1px solid #ddd",
                  padding: "6px 12px",
                  fontSize: "12px",
                  fontFamily: "var(--sans)",
                  outline: "none",
                  backgroundColor: "var(--white)"
                }}
              >
                <option value="default">Original Order</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
                <option value="name-desc">Name: Z to A</option>
              </select>
            </div>
          </div>

          {/* Products Grid */}
          {sortedProducts.length === 0 ? (
            <div style={{ textAlign: "center", padding: "80px 0", border: "1px dashed #ddd" }}>
              <h4 style={{ fontFamily: "var(--serif)", fontSize: "18px", marginBottom: "10px" }}>No products match your criteria.</h4>
              <p style={{ fontSize: "13px", color: "#666", fontFamily: "var(--sans)" }}>Try broadening your search keywords or resetting filters.</p>
              <button 
                onClick={() => {
                  setSearchQuery("")
                  setSelectedCategory("all")
                  setSelectedFitment("all")
                  setSelectedMaterial("all")
                  setSortBy("default")
                }}
                className="btn"
                style={{ marginTop: "20px", padding: "10px 24px", fontSize: "11px" }}
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="product-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "30px" }}>
              {sortedProducts.map((product) => (
                <Link href={`/products/${product.id}`} key={product.id} style={{ textDecoration: "none", color: "inherit" }}>
                  <div className="product-card" style={{
                    position: "relative",
                    padding: "15px",
                    transition: "0.5s cubic-bezier(0.165, 0.84, 0.44, 1)",
                    backgroundColor: "var(--white)",
                    border: "1px solid #f0f0f0",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between"
                  }}>
                    <div>
                      <div className="product-image-container" style={{ width: "100%", height: "260px", overflow: "hidden", marginBottom: "15px", position: "relative", backgroundColor: "#fbfbfb" }}>
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.8s" }}
                        />
                        <div style={{
                          position: "absolute",
                          top: "10px",
                          left: "10px",
                          backgroundColor: "var(--black)",
                          color: "var(--white)",
                          fontSize: "8px",
                          textTransform: "uppercase",
                          padding: "3px 6px",
                          letterSpacing: "1px"
                        }}>
                          {product.fitment}
                        </div>
                        {product.stock === 0 && (
                          <div style={{
                            position: "absolute",
                            inset: 0,
                            backgroundColor: "rgba(255,255,255,0.75)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: "var(--serif)",
                            fontSize: "12px",
                            textTransform: "uppercase",
                            letterSpacing: "2px",
                            color: "red",
                            fontWeight: "600"
                          }}>
                            Out Of Stock
                          </div>
                        )}
                      </div>
                      <div className="product-info" style={{ textAlign: "center" }}>
                        <h3 style={{ fontSize: "13px", letterSpacing: "1px", fontFamily: "var(--serif)", marginBottom: "6px", textTransform: "uppercase", minHeight: "38px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          {product.name}
                        </h3>
                        <p style={{ fontSize: "11px", color: "#888", marginBottom: "5px", textTransform: "uppercase", letterSpacing: "1px" }}>{product.material}</p>
                      </div>
                    </div>
                    <div style={{ textAlign: "center", marginTop: "10px" }}>
                      <p className="product-price" style={{ fontSize: "13px", fontFamily: "var(--sans)", color: "var(--black)", fontWeight: "500" }}>
                        ${product.price.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </main>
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
