"use client"

import React from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useStore } from "@/lib/store-context"

export default function AboutPage() {
  const { websiteContent, isLoaded } = useStore()

  if (!isLoaded) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", fontFamily: "var(--sans)", color: "#777" }}>
        Loading About Page...
      </div>
    )
  }

  return (
    <>
      <Header />
      <div className="container" style={{ marginTop: "50px" }}>
        {/* Banner Section */}
        <div className="section-title">
          <h2>Our Innovation</h2>
          <p style={{ fontFamily: "var(--sans)", fontSize: "11px", color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "1.5px", marginTop: "10px" }}>
            The story of athletic mastery, carbon technology & ergonomic precision
          </p>
        </div>

        {/* Story Block 1 */}
        <div className="feature-block">
          <div className="feature-text">
            <h3 style={{ fontSize: "24px", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "20px", color: "var(--foreground)", fontStyle: "italic" }}>
              {websiteContent.aboutTitle}
            </h3>
            <p style={{ fontSize: "14px", color: "var(--muted-foreground)", lineHeight: "1.8", marginBottom: "20px", fontFamily: "var(--sans)" }}>
              {websiteContent.aboutText}
            </p>
            <p style={{ fontSize: "14px", color: "var(--muted-foreground)", lineHeight: "1.8", fontFamily: "var(--sans)" }}>
              Apex Athletics was founded in 2018 in Boston, MA by a team of competitive marathon runners, cricket batmakers, and mechanical engineers. Our mission was simple: eliminate sub-par composite materials that lead to premature equipment degradation. Today, we supply varsity athletic setups and professional sports franchises worldwide, engineering gear that stands up to severe tournament load.
            </p>
          </div>
          <div className="feature-image">
            <img 
              src="https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1200" 
              alt="Apex Training Lab" 
            />
          </div>
        </div>

        {/* Pillars of Quality */}
        <div style={{ padding: "30px 20px", backgroundColor: "var(--grey-light)", marginBottom: "80px", textAlign: "center", borderRadius: "8px", border: "1px solid var(--border)" }}>
          <h3 style={{ fontSize: "20px", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "40px", fontStyle: "italic", color: "var(--foreground)" }}>
            Our Four Pillars of Performance
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "30px" }}>
            <div style={{ padding: "10px" }}>
              <h4 style={{ fontSize: "14px", letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: "12px", color: "var(--foreground)", fontFamily: "var(--display)" }}>1. Composite Engineering</h4>
              <p style={{ fontSize: "12px", color: "var(--muted-foreground)", lineHeight: "1.7", fontFamily: "var(--sans)" }}>
                We weave military-grade carbon fibers into footwear plates and leg armor, optimizing strength-to-weight margins.
              </p>
            </div>
            <div style={{ padding: "10px" }}>
              <h4 style={{ fontSize: "14px", letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: "12px", color: "var(--foreground)", fontFamily: "var(--display)" }}>2. Sweetspot Precision</h4>
              <p style={{ fontSize: "12px", color: "var(--muted-foreground)", lineHeight: "1.7", fontFamily: "var(--sans)" }}>
                Our Grade-1 English Willow bats are handcrafted, carving perfect pick-up curves and thick, powerful hitting zones.
              </p>
            </div>
            <div style={{ padding: "10px" }}>
              <h4 style={{ fontSize: "14px", letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: "12px", color: "var(--foreground)", fontFamily: "var(--display)" }}>3. Heavy Stress Testing</h4>
              <p style={{ fontSize: "12px", color: "var(--muted-foreground)", lineHeight: "1.7", fontFamily: "var(--sans)" }}>
                Every basketball valve and soccer seam undergoes pneumatic inflation checks and seam impact drops before leaving our vault.
              </p>
            </div>
            <div style={{ padding: "10px" }}>
              <h4 style={{ fontSize: "14px", letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: "12px", color: "var(--foreground)", fontFamily: "var(--display)" }}>4. Breathable Ventilation</h4>
              <p style={{ fontSize: "12px", color: "var(--muted-foreground)", lineHeight: "1.7", fontFamily: "var(--sans)" }}>
                From desert marathons to sweaty training floors, our meshes and composite linings maintain high-level sweat evaporation.
              </p>
            </div>
          </div>
        </div>

        {/* Gallery Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "30px", marginBottom: "50px" }}>
          <div style={{ height: "350px", overflow: "hidden", border: "1px solid var(--border)", borderRadius: "8px" }}>
            <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800" alt="Footwear design specs" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div style={{ height: "350px", overflow: "hidden", border: "1px solid var(--border)", borderRadius: "8px" }}>
            <img src="https://images.unsplash.com/photo-1531415080290-bc98545ab3ef?q=80&w=800" alt="Bat oiling & carving" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div style={{ height: "350px", overflow: "hidden", border: "1px solid var(--border)", borderRadius: "8px" }}>
            <img src="https://images.unsplash.com/photo-1586401100295-7a8096fd231a?q=80&w=800" alt="Hex weights casting" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
