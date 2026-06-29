"use client"

import React from "react"
import Link from "next/link"
import { useStore } from "@/lib/store-context"

export const Footer: React.FC = () => {
  const { websiteContent } = useStore()

  return (
    <footer style={{ backgroundColor: "var(--grey-light)", padding: "80px 0 40px", marginTop: "100px", borderTop: "1px solid #eee" }}>
      <div className="container">
        <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1.5fr", gap: "60px" }}>
          <div className="footer-col">
            <h4 style={{ fontFamily: "var(--serif)", fontSize: "14px", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "20px" }}>BABJI RADIATOR</h4>
            <p style={{ fontSize: "13px", color: "#666", lineHeight: "1.8", marginBottom: "15px" }}>
              {websiteContent.heroDescription}
            </p>
            <p style={{ fontSize: "13px", color: "#666", lineHeight: "1.8" }}>
              <strong>Address:</strong> {websiteContent.contactAddress}<br />
              <strong>Phone:</strong> {websiteContent.contactPhone}<br />
              <strong>Email:</strong> {websiteContent.contactEmail}
            </p>
          </div>
          
          <div className="footer-col">
            <h4 style={{ fontFamily: "var(--serif)", fontSize: "14px", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "20px" }}>Quick Links</h4>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/products" style={{ textDecoration: "none", color: "#666", fontSize: "13px" }}>Browse Radiators</Link>
              </li>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/about" style={{ textDecoration: "none", color: "#666", fontSize: "13px" }}>Our Heritage</Link>
              </li>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/contact" style={{ textDecoration: "none", color: "#666", fontSize: "13px" }}>Contact Support</Link>
              </li>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/orders" style={{ textDecoration: "none", color: "#666", fontSize: "13px" }}>Track Your Order</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 style={{ fontFamily: "var(--serif)", fontSize: "14px", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "20px" }}>Categories</h4>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/products?category=Tractor+Radiators" style={{ textDecoration: "none", color: "#666", fontSize: "13px" }}>Tractor Radiators</Link>
              </li>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/products?category=Truck+Radiators" style={{ textDecoration: "none", color: "#666", fontSize: "13px" }}>Truck Radiators</Link>
              </li>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/products?category=Radiator+Cores" style={{ textDecoration: "none", color: "#666", fontSize: "13px" }}>Radiator Cores</Link>
              </li>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/products?category=Cooling+Accessories" style={{ textDecoration: "none", color: "#666", fontSize: "13px" }}>Cooling Spares</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 style={{ fontFamily: "var(--serif)", fontSize: "14px", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "20px" }}>Newsletter</h4>
            <p style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", color: "#999", marginBottom: "15px" }}>
              Stay updated on cooling technology & catalog updates
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert("Thank you for subscribing to our newsletter!") }}>
              <input type="email" placeholder="Your Email Address" className="newsletter-input" style={{ width: "100%", padding: "10px 0", border: "none", borderBottom: "1px solid #ccc", background: "none", outline: "none", fontSize: "13px", marginBottom: "15px" }} required />
              <button type="submit" style={{
                background: "none",
                border: "none",
                borderBottom: "1px solid var(--black)",
                fontSize: "11px",
                textTransform: "uppercase",
                letterSpacing: "2px",
                paddingBottom: "2px",
                cursor: "pointer",
                fontFamily: "var(--sans)",
                color: "var(--black)"
              }}>
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="footer-bottom" style={{ textAlign: "center", borderTop: "1px solid #ddd", paddingTop: "30px", marginTop: "50px", fontSize: "11px", letterSpacing: "1px", color: "#999" }}>
          © {new Date().getFullYear()} BABJI RADIATOR ASSEMBLY MAISON. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  )
}
