"use client"

import React, { useState } from "react"
import Link from "next/link"
import { useStore } from "@/lib/store-context"
import { useRouter } from "next/navigation"

export const Header: React.FC = () => {
  const { cart, websiteContent } = useStore()
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`)
      setIsSearchOpen(false)
    }
  }

  return (
    <>
      <div className="announcement-bar" style={{
        backgroundColor: "var(--black)",
        color: "var(--white)",
        textAlign: "center",
        fontSize: "11px",
        padding: "8px 20px",
        letterSpacing: "1px",
        textTransform: "uppercase",
        fontFamily: "var(--sans)"
      }}>
        {websiteContent.announcement}
      </div>
      <header style={{ position: "sticky", top: 0, zIndex: 1000, background: "rgba(255, 255, 255, 0.98)", borderBottom: "1px solid #f0f0f0", padding: "25px 0" }}>
        <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
          <nav className="desktop-nav">
            <ul style={{ display: "flex", gap: "25px", listStyle: "none", alignItems: "center" }}>
              <li>
                <Link href="/products" style={{ textDecoration: "none", color: "var(--black)", fontSize: "11px", textTransform: "uppercase", letterSpacing: "2px" }}>Products</Link>
              </li>
              <li>
                <Link href="/about" style={{ textDecoration: "none", color: "var(--black)", fontSize: "11px", textTransform: "uppercase", letterSpacing: "2px" }}>About Us</Link>
              </li>
              <li>
                <Link href="/contact" style={{ textDecoration: "none", color: "var(--black)", fontSize: "11px", textTransform: "uppercase", letterSpacing: "2px" }}>Contact</Link>
              </li>
              <li>
                <Link href="/orders" style={{ textDecoration: "none", color: "var(--black)", fontSize: "11px", textTransform: "uppercase", letterSpacing: "2px" }}>Track Order</Link>
              </li>
            </ul>
          </nav>
          
          <Link href="/" className="logo" style={{ fontSize: "22px", letterSpacing: "5px", fontWeight: "400", fontFamily: "var(--serif)", textDecoration: "none", color: "var(--black)" }}>
            BABJI RADIATOR
          </Link>
          
          <div className="header-icons" style={{ display: "flex", gap: "20px", alignItems: "center" }}>
            <button 
              onClick={() => setIsSearchOpen(true)}
              style={{ background: "none", border: "none", cursor: "pointer", fontSize: "11px", textTransform: "uppercase", letterSpacing: "2px", fontFamily: "var(--sans)", color: "var(--black)" }}
            >
              Search
            </button>
            <Link href="/cart" style={{ textDecoration: "none", color: "var(--black)", fontSize: "11px", textTransform: "uppercase", letterSpacing: "2px" }}>
              Cart ({cartCount})
            </Link>
            <Link href="/admin" className="btn" style={{ padding: "8px 16px", fontSize: "10px", letterSpacing: "1px", marginLeft: "10px" }}>
              Admin Panel
            </Link>
          </div>
        </div>
      </header>

      {isSearchOpen && (
        <div className="search-modal-overlay" onClick={() => setIsSearchOpen(false)} style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          backdropFilter: "blur(4px)",
          zIndex: 9999,
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          paddingTop: "10%"
        }}>
          <div className="search-modal" onClick={(e) => e.stopPropagation()} style={{
            backgroundColor: "var(--white)",
            width: "90%",
            maxWidth: "600px",
            padding: "40px",
            boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
            position: "relative"
          }}>
            <button className="search-close" onClick={() => setIsSearchOpen(false)} style={{
              position: "absolute",
              top: "20px",
              right: "20px",
              background: "none",
              border: "none",
              fontSize: "24px",
              cursor: "pointer"
            }}>
              ×
            </button>
            <form onSubmit={handleSearchSubmit}>
              <input
                type="text"
                placeholder="Search tractor & truck radiators..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
                autoFocus
                style={{
                  width: "100%",
                  border: "none",
                  borderBottom: "1px solid var(--black)",
                  padding: "10px 0",
                  fontSize: "18px",
                  fontFamily: "var(--serif)",
                  outline: "none",
                  marginBottom: "20px"
                }}
              />
            </form>
            <div className="search-suggestions">
              <p style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", color: "#999", marginBottom: "10px" }}>Popular searches:</p>
              <div className="search-tags" style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                {["Mahindra", "John Deere", "Tata", "Truck Core", "Copper", "Swaraj"].map((tag) => (
                  <button 
                    key={tag}
                    onClick={() => {
                      setSearchQuery(tag)
                      router.push(`/products?search=${encodeURIComponent(tag)}`)
                      setIsSearchOpen(false)
                    }}
                    style={{
                      background: "none",
                      border: "1px solid #ddd",
                      padding: "6px 14px",
                      fontSize: "11px",
                      cursor: "pointer",
                      fontFamily: "var(--sans)",
                      transition: "0.3s"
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
