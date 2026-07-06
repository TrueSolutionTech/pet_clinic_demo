"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { useStore } from "@/lib/store-context"
import { useRouter, usePathname } from "next/navigation"
import { useTheme } from "next-themes"
import { Home, Grid, ShoppingBag, User, Menu, Search, X, Heart, Moon, Sun, ArrowRight } from "lucide-react"

export const Header: React.FC = () => {
  const { cart, wishlist, categories, websiteContent } = useStore()
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [mounted, setMounted] = useState(false)
  
  const router = useRouter()
  const pathname = usePathname()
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
      setIsDrawerOpen(false)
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
          
          {/* Mobile Menu Toggle (Hamburger) */}
          <button 
            onClick={() => setIsDrawerOpen(true)}
            className="mobile-menu-toggle"
            style={{ 
              display: "none", 
              background: "none", 
              border: "none", 
              cursor: "pointer", 
              color: "var(--foreground)", 
              padding: "5px",
              alignItems: "center",
              justifyContent: "center"
            }}
            title="Open Menu"
          >
            <Menu size={22} />
          </button>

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

          {/* Navigation Links (Desktop only) */}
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

      {/* Mobile Drawer (Slide-out menu for Hamburger icon) */}
      <div className={`mobile-drawer-overlay ${isDrawerOpen ? "open" : ""}`} onClick={() => setIsDrawerOpen(false)} />
      <div className={`mobile-drawer ${isDrawerOpen ? "open" : ""}`}>
        <div>
          <div className="mobile-drawer-header">
            <Link href="/" className="logo" onClick={() => setIsDrawerOpen(false)} style={{ fontSize: "20px", textDecoration: "none", color: "var(--foreground)", fontStyle: "italic", fontWeight: "900" }}>
              <span style={{ color: "var(--primary)" }}>APEX</span> ATHLETICS
            </Link>
            <button className="mobile-drawer-close" onClick={() => setIsDrawerOpen(false)}>
              <X size={24} />
            </button>
          </div>

          {/* Quick Keyword Search inside drawer */}
          <form onSubmit={handleSearchSubmit} style={{ marginBottom: "30px", position: "relative" }}>
            <input 
              type="text" 
              placeholder="Search equipment..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: "100%",
                padding: "12px 40px 12px 16px",
                border: "1px solid var(--border)",
                borderRadius: "6px",
                outline: "none",
                fontSize: "13px",
                fontFamily: "var(--sans)",
                backgroundColor: "var(--background)",
                color: "var(--foreground)"
              }}
            />
            <button type="submit" style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "var(--muted-foreground)", cursor: "pointer" }}>
              <Search size={18} />
            </button>
          </form>

          {/* Mobile navigation links list */}
          <ul className="mobile-drawer-links">
            <li>
              <Link href="/products" className="mobile-drawer-link" onClick={() => setIsDrawerOpen(false)}>Products</Link>
            </li>
            <li>
              <Link href="/about" className="mobile-drawer-link" onClick={() => setIsDrawerOpen(false)}>Our Story</Link>
            </li>
            <li>
              <Link href="/contact" className="mobile-drawer-link" onClick={() => setIsDrawerOpen(false)}>Support</Link>
            </li>
            <li>
              <Link href="/products?wishlist=true" className="mobile-drawer-link" onClick={() => setIsDrawerOpen(false)} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                Wishlist <span style={{ fontSize: "11px", color: "var(--primary)", fontWeight: "700" }}>({wishlistCount})</span>
              </Link>
            </li>
            <li>
              <Link href="/orders" className="mobile-drawer-link" onClick={() => setIsDrawerOpen(false)}>My Account</Link>
            </li>
            <li>
              <Link href="/admin" className="mobile-drawer-link" onClick={() => setIsDrawerOpen(false)} style={{ color: "var(--primary)", fontWeight: "800" }}>Admin Panel</Link>
            </li>
          </ul>
        </div>

        {/* Drawer footer details */}
        <div style={{ borderTop: "1px solid var(--border)", paddingTop: "20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px" }}>
            <span style={{ fontSize: "12px", color: "var(--muted-foreground)", fontWeight: "600" }}>Appearance:</span>
            {mounted && (
              <button 
                onClick={toggleTheme}
                style={{ 
                  background: "var(--background)", 
                  border: "1px solid var(--border)", 
                  cursor: "pointer", 
                  fontSize: "14px",
                  color: "var(--foreground)", 
                  padding: "6px 12px", 
                  borderRadius: "4px",
                  display: "flex", 
                  alignItems: "center",
                  gap: "8px"
                }}
              >
                {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
                <span style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase" }}>{theme === "dark" ? "Light" : "Dark"}</span>
              </button>
            )}
          </div>
          <p style={{ fontSize: "10px", color: "var(--muted-foreground)", lineHeight: "1.4" }}>
            Apex Athletics Corporation.<br />Professional Athletic Gear.
          </p>
        </div>
      </div>

      {/* Categories Bottom Sheet Drawer */}
      {isCategoriesOpen && (
        <div className="bottom-sheet-overlay open" onClick={() => setIsCategoriesOpen(false)}>
          <div className="bottom-sheet open" onClick={(e) => e.stopPropagation()}>
            <div className="bottom-sheet-handle" onClick={() => setIsCategoriesOpen(false)} />
            <div className="bottom-sheet-header">
              <h3 style={{ fontFamily: "var(--display)", fontSize: "16px", fontStyle: "italic", textTransform: "uppercase" }}>Select Discipline</h3>
              <button onClick={() => setIsCategoriesOpen(false)} style={{ background: "none", border: "none", fontSize: "20px", cursor: "pointer", color: "var(--foreground)" }}>×</button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {categories.map((cat) => (
                <Link
                  href={`/products?category=${encodeURIComponent(cat.name)}`}
                  key={cat.id}
                  onClick={() => setIsCategoriesOpen(false)}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "16px 20px",
                    backgroundColor: "var(--background)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                    textDecoration: "none",
                    color: "var(--foreground)",
                    fontWeight: "600",
                    fontSize: "14px"
                  }}
                >
                  <span>{cat.name}</span>
                  <ArrowRight size={16} style={{ color: "var(--primary)" }} />
                </Link>
              ))}
              <Link
                href="/products"
                onClick={() => setIsCategoriesOpen(false)}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "16px 20px",
                  backgroundColor: "var(--primary)",
                  borderRadius: "8px",
                  textDecoration: "none",
                  color: "#ffffff",
                  fontWeight: "700",
                  fontSize: "14px",
                  marginTop: "10px",
                  textAlign: "center"
                }}
              >
                <span style={{ width: "100%", textAlign: "center", textTransform: "uppercase", letterSpacing: "1px" }}>Browse All Vault</span>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Sticky Bottom Navigation Bar */}
      <nav className="mobile-bottom-nav">
        <Link href="/" className={`mobile-bottom-nav-item ${pathname === "/" ? "active" : ""}`}>
          <Home size={20} />
          <span>Home</span>
        </Link>
        <button onClick={() => setIsCategoriesOpen(true)} className={`mobile-bottom-nav-item ${isCategoriesOpen ? "active" : ""}`} style={{ background: "none", border: "none", cursor: "pointer" }}>
          <Grid size={20} />
          <span>Categories</span>
        </button>
        <Link href="/cart" className={`mobile-bottom-nav-item ${pathname === "/cart" ? "active" : ""}`} style={{ position: "relative" }}>
          <ShoppingBag size={20} />
          <span>Cart</span>
          {cartCount > 0 && (
            <span style={{
              position: "absolute",
              top: "4px",
              right: "calc(50% - 18px)",
              backgroundColor: "var(--primary)",
              color: "#fff",
              minWidth: "16px",
              height: "16px",
              borderRadius: "50%",
              fontSize: "8px",
              fontWeight: "900",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1.5px solid var(--black)",
              padding: "2px"
            }}>
              {cartCount}
            </span>
          )}
        </Link>
        <Link href="/orders" className={`mobile-bottom-nav-item ${pathname === "/orders" ? "active" : ""}`}>
          <User size={20} />
          <span>Profile</span>
        </Link>
      </nav>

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

