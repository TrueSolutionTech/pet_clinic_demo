"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { useStore } from "@/lib/store-context"
import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"

export const Header: React.FC = () => {
  const { cart, wishlist, websiteContent } = useStore()
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [mounted, setMounted] = useState(false)
  const router = useRouter()
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)
  const wishlistCount = wishlist.length

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`)
      setIsSearchOpen(false)
    }
  }

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  return (
    <>
      {/* Announcement Bar */}
      <div className="announcement-bar" style={{
        backgroundColor: "var(--primary)",
        color: "#ffffff",
        textAlign: "center",
        fontSize: "10px",
        fontWeight: "700",
        padding: "8px 20px",
        letterSpacing: "1.5px",
        textTransform: "uppercase",
      }}>
        {websiteContent.announcement}
      </div>

      {/* Main Header Container */}
      <header>
        <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
          {/* Brand Logo */}
          <Link href="/" className="logo" style={{ 
            fontSize: "24px", 
            letterSpacing: "2px", 
            fontWeight: "900", 
            textDecoration: "none", 
            color: "var(--foreground)",
            fontStyle: "italic",
            display: "flex",
            alignItems: "center",
            gap: "5px"
          }}>
            <span style={{ color: "var(--primary)" }}>APEX</span>
            <span>ATHLETICS</span>
          </Link>

          {/* Navigation Links */}
          <nav className="desktop-nav">
            <ul style={{ display: "flex", gap: "30px", listStyle: "none", alignItems: "center" }}>
              <li>
                <Link href="/products" style={{ textDecoration: "none", color: "var(--foreground)", fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px", transition: "color 0.2s" }} className="hover:text-primary">Products</Link>
              </li>
              <li>
                <Link href="/about" style={{ textDecoration: "none", color: "var(--foreground)", fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px", transition: "color 0.2s" }} className="hover:text-primary">Our Story</Link>
              </li>
              <li>
                <Link href="/contact" style={{ textDecoration: "none", color: "var(--foreground)", fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px", transition: "color 0.2s" }} className="hover:text-primary">Support</Link>
              </li>
              <li>
                <Link href="/orders" style={{ textDecoration: "none", color: "var(--foreground)", fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px", transition: "color 0.2s" }} className="hover:text-primary">My Account</Link>
              </li>
            </ul>
          </nav>
          
          {/* Header Controls */}
          <div className="header-icons" style={{ display: "flex", gap: "25px", alignItems: "center" }}>
            {/* Search Trigger */}
            <button 
              onClick={() => setIsSearchOpen(true)}
              style={{ background: "none", border: "none", cursor: "pointer", fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px", color: "var(--foreground)", transition: "color 0.2s" }}
              className="hover:text-primary"
            >
              Search
            </button>

            {/* Wishlist Link */}
            <Link href="/products?wishlist=true" style={{ textDecoration: "none", color: "var(--foreground)", fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px", display: "flex", alignItems: "center", gap: "5px", transition: "color 0.2s" }} className="hover:text-primary">
              Wishlist <span style={{
                backgroundColor: wishlistCount > 0 ? "var(--primary)" : "var(--muted)",
                color: wishlistCount > 0 ? "#fff" : "var(--muted-foreground)",
                padding: "2px 7px",
                borderRadius: "10px",
                fontSize: "9px",
                fontWeight: "800"
              }}>{wishlistCount}</span>
            </Link>

            {/* Cart Link */}
            <Link href="/cart" style={{ textDecoration: "none", color: "var(--foreground)", fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px", display: "flex", alignItems: "center", gap: "5px", transition: "color 0.2s" }} className="hover:text-primary">
              Cart <span style={{
                backgroundColor: cartCount > 0 ? "var(--primary)" : "var(--muted)",
                color: cartCount > 0 ? "#fff" : "var(--muted-foreground)",
                padding: "2px 7px",
                borderRadius: "10px",
                fontSize: "9px",
                fontWeight: "800"
              }}>{cartCount}</span>
            </Link>

            {/* Theme Toggle Button */}
            {mounted && (
              <button 
                onClick={toggleTheme}
                style={{ 
                  background: "none", 
                  border: "none", 
                  cursor: "pointer", 
                  fontSize: "16px",
                  color: "var(--foreground)", 
                  padding: "5px", 
                  display: "flex", 
                  alignItems: "center" 
                }}
                title="Toggle Theme"
              >
                {theme === "dark" ? "☀️" : "🌙"}
              </button>
            )}

            {/* Admin Entry Panel Button */}
            <Link href="/admin" className="btn" style={{ padding: "8px 16px", fontSize: "10px", letterSpacing: "1px", marginLeft: "5px", textTransform: "uppercase" }}>
              Admin
            </Link>
          </div>
        </div>
      </header>

      {/* Full Screen Search Suggestion Overlay */}
      {isSearchOpen && (
        <div className="search-modal-overlay" onClick={() => setIsSearchOpen(false)}>
          <div className="search-modal" onClick={(e) => e.stopPropagation()}>
            <button className="search-close" onClick={() => setIsSearchOpen(false)}>
              ×
            </button>
            <form onSubmit={handleSearchSubmit}>
              <input
                type="text"
                placeholder="Search premium sports equipment..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
                autoFocus
              />
            </form>
            <div className="search-suggestions" style={{ marginTop: "30px" }}>
              <p style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "1.5px", color: "var(--muted-foreground)", marginBottom: "15px", fontWeight: "700" }}>Popular searches:</p>
              <div className="search-tags" style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                {["Strike Pro", "English Willow", "Carbon Shoes", "Dumbbells", "Leather Basketball", "Apex"].map((tag) => (
                  <button 
                    key={tag}
                    onClick={() => {
                      setSearchQuery(tag)
                      router.push(`/products?search=${encodeURIComponent(tag)}`)
                      setIsSearchOpen(false)
                    }}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
