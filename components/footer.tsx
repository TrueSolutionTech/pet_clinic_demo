"use client"

import React from "react"
import Link from "next/link"
import { useStore } from "@/lib/store-context"

export const Footer: React.FC = () => {
  const { websiteContent } = useStore()

  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-col">
            <h4 style={{ color: "var(--foreground)", fontSize: "16px", fontStyle: "italic", fontWeight: "900", marginBottom: "20px" }}>
              <span style={{ color: "var(--primary)" }}>APEX</span> ATHLETICS
            </h4>
            <p style={{ fontSize: "13px", color: "var(--muted-foreground)", lineHeight: "1.8", marginBottom: "15px" }}>
              {websiteContent.heroDescription}
            </p>
            <p style={{ fontSize: "13px", color: "var(--muted-foreground)", lineHeight: "1.8" }}>
              <strong>Vault Base:</strong> {websiteContent.contactAddress}<br />
              <strong>Hotline:</strong> {websiteContent.contactPhone}<br />
              <strong>Secure Desk:</strong> {websiteContent.contactEmail}
            </p>
          </div>
          
          {/* Quick Links */}
          <div className="footer-col">
            <h4 style={{ color: "var(--foreground)", fontSize: "13px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "20px" }}>Quick Links</h4>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/products" style={{ textDecoration: "none", color: "var(--muted-foreground)", fontSize: "13px", transition: "color 0.2s" }} className="hover:text-primary">All Equipment</Link>
              </li>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/about" style={{ textDecoration: "none", color: "var(--muted-foreground)", fontSize: "13px", transition: "color 0.2s" }} className="hover:text-primary">Our Innovation</Link>
              </li>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/contact" style={{ textDecoration: "none", color: "var(--muted-foreground)", fontSize: "13px", transition: "color 0.2s" }} className="hover:text-primary">Direct Support</Link>
              </li>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/orders" style={{ textDecoration: "none", color: "var(--muted-foreground)", fontSize: "13px", transition: "color 0.2s" }} className="hover:text-primary">Track Order</Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="footer-col">
            <h4 style={{ color: "var(--foreground)", fontSize: "13px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "20px" }}>Categories</h4>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/products?category=Football" style={{ textDecoration: "none", color: "var(--muted-foreground)", fontSize: "13px", transition: "color 0.2s" }} className="hover:text-primary">Football Vault</Link>
              </li>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/products?category=Cricket" style={{ textDecoration: "none", color: "var(--muted-foreground)", fontSize: "13px", transition: "color 0.2s" }} className="hover:text-primary">Cricket Core</Link>
              </li>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/products?category=Gym+%26+Fitness" style={{ textDecoration: "none", color: "var(--muted-foreground)", fontSize: "13px", transition: "color 0.2s" }} className="hover:text-primary">Gym Armor</Link>
              </li>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/products?category=Running" style={{ textDecoration: "none", color: "var(--muted-foreground)", fontSize: "13px", transition: "color 0.2s" }} className="hover:text-primary">Velocity Running</Link>
              </li>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/products?category=Basketball" style={{ textDecoration: "none", color: "var(--muted-foreground)", fontSize: "13px", transition: "color 0.2s" }} className="hover:text-primary">Basketball Forge</Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-col">
            <h4 style={{ color: "var(--foreground)", fontSize: "13px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "20px" }}>Apex Club Newsletter</h4>
            <p style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", color: "var(--muted-foreground)", marginBottom: "15px", fontWeight: "600" }}>
              Join to get exclusive releases and member perks
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert("Welcome to the Apex Athletics club!") }}>
              <input type="email" placeholder="ENTER YOUR EMAIL" className="newsletter-input" required />
              <button type="submit" style={{
                background: "none",
                border: "none",
                borderBottom: "2px solid var(--primary)",
                fontSize: "11px",
                fontWeight: "700",
                textTransform: "uppercase",
                letterSpacing: "2px",
                paddingBottom: "4px",
                cursor: "pointer",
                fontFamily: "var(--display)",
                color: "var(--foreground)",
                transition: "color 0.2s"
              }} className="hover:text-primary">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        {/* Footer Bottom copyright */}
        <div className="footer-bottom">
          © {new Date().getFullYear()} APEX ATHLETICS CORP. ALL RIGHTS RESERVED. FORGED FOR ATHLETES.
        </div>
      </div>
    </footer>
  )
}
