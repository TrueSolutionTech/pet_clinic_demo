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
        <div className="section-title" style={{ textAlign: "center", marginBottom: "60px" }}>
          <h2 style={{ fontSize: "28px", letterSpacing: "4px" }}>Our Heritage</h2>
          <p style={{ fontFamily: "var(--sans)", fontSize: "11px", color: "#777", textTransform: "uppercase", letterSpacing: "1px", marginTop: "10px" }}>
            The story of cooling mastery & engineering resilience
          </p>
        </div>

        {/* Story Block 1 */}
        <div className="feature-block" style={{ display: "flex", alignItems: "center", gap: "60px", flexWrap: "wrap", marginBottom: "80px" }}>
          <div className="feature-text" style={{ flex: "1 1 450px", padding: "20px" }}>
            <h3 style={{ fontFamily: "var(--serif)", fontSize: "22px", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "20px" }}>
              {websiteContent.aboutTitle}
            </h3>
            <p style={{ fontSize: "14px", color: "#555", lineHeight: "2", marginBottom: "20px", fontFamily: "var(--sans)" }}>
              {websiteContent.aboutText}
            </p>
            <p style={{ fontSize: "14px", color: "#555", lineHeight: "2", fontFamily: "var(--sans)" }}>
              Established over four decades ago, Babji Radiator started as a small soldering repair shop. Today, we stand as one of the region's premier custom assembly ateliers for agricultural and logistics machinery. Our radiators power thousands of tractors, freight haulers, and stationary generators, cooling the engines that drive the economy.
            </p>
          </div>
          <div className="feature-image" style={{ flex: "1 1 450px", height: "450px" }}>
            <img 
              src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=1200" 
              alt="Industrial Radiator Shop" 
              style={{ width: "100%", height: "100%", objectFit: "cover", border: "1px solid #eee" }}
            />
          </div>
        </div>

        {/* Manufacturing standards */}
        <div style={{ padding: "60px", backgroundColor: "var(--grey-light)", marginBottom: "80px", textAlign: "center" }}>
          <h3 style={{ fontFamily: "var(--serif)", fontSize: "20px", letterSpacing: "3px", textTransform: "uppercase", marginBottom: "40px" }}>
            Our Four Pillars of Quality
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "30px" }}>
            <div style={{ padding: "10px" }}>
              <h4 style={{ fontFamily: "var(--serif)", fontSize: "15px", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "15px", color: "var(--black)" }}>1. Solder Metallurgy</h4>
              <p style={{ fontSize: "12px", color: "#666", lineHeight: "1.7", fontFamily: "var(--sans)" }}>
                We use proprietary lead-tin ratios for core-to-header soldering, guaranteeing joint plasticity that withstands severe vehicle vibrations.
              </p>
            </div>
            <div style={{ padding: "10px" }}>
              <h4 style={{ fontFamily: "var(--serif)", fontSize: "15px", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "15px", color: "var(--black)" }}>2. Flat Fin Geometry</h4>
              <p style={{ fontSize: "12px", color: "#666", lineHeight: "1.7", fontFamily: "var(--sans)" }}>
                Farming fields generate heavy dust. Our custom radiator cores use flat-fin arrangements to ease chaff clearing and avoid clogging.
              </p>
            </div>
            <div style={{ padding: "10px" }}>
              <h4 style={{ fontFamily: "var(--serif)", fontSize: "15px", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "15px", color: "var(--black)" }}>3. Dual Pressure Testing</h4>
              <p style={{ fontSize: "12px", color: "#666", lineHeight: "1.7", fontFamily: "var(--sans)" }}>
                Every single assembly undergoes a dry air pressure test and a submerged bubble leak test at 35-40 PSI before receiving serial validation.
              </p>
            </div>
            <div style={{ padding: "10px" }}>
              <h4 style={{ fontFamily: "var(--serif)", fontSize: "15px", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "15px", color: "var(--black)" }}>4. Climate Hardened</h4>
              <p style={{ fontSize: "12px", color: "#666", lineHeight: "1.7", fontFamily: "var(--sans)" }}>
                From sub-zero trucking passes to blistering summer harvests, our radiator copper cores maintain stable thermal exchange margins.
              </p>
            </div>
          </div>
        </div>

        {/* Heritage Image Row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "30px", marginBottom: "50px" }}>
          <div style={{ height: "350px", overflow: "hidden", border: "1px solid #eee" }}>
            <img src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800" alt="Core detail" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div style={{ height: "350px", overflow: "hidden", border: "1px solid #eee" }}>
            <img src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800" alt="Machinery lathe" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div style={{ height: "350px", overflow: "hidden", border: "1px solid #eee" }}>
            <img src="https://images.unsplash.com/photo-1516576880881-14017abe70f6?q=80&w=800" alt="Engine block" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
