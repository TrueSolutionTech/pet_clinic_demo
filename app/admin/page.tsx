"use client"

import React, { useState } from "react"
import { useStore, Product, Category, Order, Inquiry } from "@/lib/store-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { toast } from "sonner"
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart,
  Pie,
  Cell
} from "recharts"

type AdminTab = "dashboard" | "products" | "categories" | "orders" | "inventory" | "inquiries" | "content" | "accounts"

export default function AdminPage() {
  const { 
    products, 
    categories, 
    orders, 
    inquiries, 
    websiteContent,
    addProduct,
    updateProduct,
    deleteProduct,
    addCategory,
    updateCategory,
    deleteCategory,
    updateOrderStatus,
    resolveInquiry,
    updateWebsiteContent,
    isLoaded
  } = useStore()

  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard")

  // --- CRUD States ---
  // Product Form State
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [prodForm, setProdForm] = useState({
    name: "", price: 0, sku: "", category: "Football", stock: 10,
    description: "", image: "", material: "Thermo-Bonded PU", brand: "Apex",
    intendedUse: "Professional Match Play", rating: 4.8, dimensions: "", weight: "", warranty: "1 Year", featured: false
  })
  const [isAddingProduct, setIsAddingProduct] = useState(false)

  // Category Form State
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)
  const [catForm, setCatForm] = useState({ name: "", description: "" })
  const [isAddingCategory, setIsAddingCategory] = useState(false)

  // Order Details / Edit State
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [newOrderStatus, setNewOrderStatus] = useState<Order["status"]>("Placed")
  const [newOrderTrackingNote, setNewOrderTrackingNote] = useState("")

  // Inquiry Resolve State
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null)
  const [inquiryNotes, setInquiryNotes] = useState("")

  // Website Content Form State
  const [contentForm, setContentForm] = useState({ ...websiteContent })

  // --- Calculations for dashboard statistics ---
  const totalSales = orders.filter(o => o.paymentStatus === "Paid").reduce((sum, o) => sum + o.total, 0)
  const totalOrdersCount = orders.length
  const uniqueCustomers = Array.from(new Set(orders.map(o => o.customerEmail))).length
  const lowStockProducts = products.filter(p => p.stock <= 5)
  const pendingInquiriesCount = inquiries.filter(i => i.status === "Pending").length

  // Recharts Chart Data Calculations
  // Daily Sales over the past week (mocking dates based on orders)
  const salesChartData = [
    { name: "Mon", Sales: 194.4 },
    { name: "Tue", Sales: 0 },
    { name: "Wed", Sales: 577.8 },
    { name: "Thu", Sales: 0 },
    { name: "Fri", Sales: 120.0 },
    { name: "Sat", Sales: 340.0 },
    { name: "Sun", Sales: totalSales - 1232.2 > 0 ? totalSales - 1232.2 : 450.0 } // fallback/sync
  ]

  // Category breakdown for Pie Chart
  const pieData = categories.map((cat) => {
    const count = products.filter(p => p.category === cat.name).length
    return { name: cat.name, value: count || 1 }
  })
  const COLORS = ["#ff1e4b", "#00f2fe", "#ccff00", "#0055ff", "#e4e4e7"]

  // --- Handlers ---
  // Product Submit
  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!prodForm.name || !prodForm.sku || prodForm.price <= 0) {
      toast.error("Please enter required fields (Name, SKU, Price).")
      return
    }

    // Convert fields to compatible format
    const processedForm = {
      ...prodForm,
      // Map back fields to match internal store context mapping
      fitment: prodForm.brand as any,
      modelFit: prodForm.intendedUse,
      rows: prodForm.rating
    }

    if (editingProduct) {
      updateProduct(editingProduct.id, processedForm as any)
      toast.success("Sports product updated successfully.")
      setEditingProduct(null)
    } else {
      addProduct(processedForm as any)
      toast.success("New sports product added to showroom vault.")
      setIsAddingProduct(false)
    }
    // reset
    setProdForm({
      name: "", price: 0, sku: "", category: categories[0]?.name || "Football", stock: 10,
      description: "", image: "", material: "Thermo-Bonded PU", brand: "Apex",
      intendedUse: "Professional Match Play", rating: 4.8, dimensions: "", weight: "", warranty: "1 Year", featured: false
    })
  }

  // Category Submit
  const handleCategorySubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!catForm.name) {
      toast.error("Category name is required.")
      return
    }

    if (editingCategory) {
      updateCategory(editingCategory.id, catForm)
      toast.success("Category details updated.")
      setEditingCategory(null)
    } else {
      addCategory(catForm)
      toast.success("New product discipline registered.")
      setIsAddingCategory(false)
    }
    setCatForm({ name: "", description: "" })
  }

  // Update Order Status Submit
  const handleUpdateOrder = (orderId: string) => {
    if (!orderId) return
    updateOrderStatus(orderId, newOrderStatus, newOrderTrackingNote || undefined)
    toast.success(`Order ${orderId} status set to: ${newOrderStatus}`)
    setSelectedOrder(null)
    setNewOrderTrackingNote("")
  }

  // Resolve Inquiry Submit
  const handleResolveInquiry = (inquiryId: string) => {
    if (!inquiryId) return
    resolveInquiry(inquiryId, inquiryNotes)
    toast.success("Athlete message marked as resolved.")
    setSelectedInquiry(null)
    setInquiryNotes("")
  }

  // Save Website Content
  const handleSaveContent = (e: React.FormEvent) => {
    e.preventDefault()
    updateWebsiteContent(contentForm)
    toast.success("Showroom homepage landing content updated.")
  }

  if (!isLoaded) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", fontFamily: "var(--sans)", color: "#777" }}>
        Loading Operations Panel Console...
      </div>
    )
  }

  return (
    <>
      <Header />
      <div style={{ display: "flex", minHeight: "80vh", fontFamily: "var(--sans)", backgroundColor: "var(--background)", color: "var(--foreground)" }}>
        
        {/* Admin Left Sidebar */}
        <aside style={{
          width: "260px",
          backgroundColor: "var(--card)",
          borderRight: "1px solid var(--border)",
          padding: "30px 0",
          display: "flex",
          flexDirection: "column",
          gap: "8px"
        }}>
          <div style={{ padding: "0 20px 20px", borderBottom: "1px solid var(--border)", marginBottom: "20px" }}>
            <h2 style={{ fontSize: "15px", letterSpacing: "2px", color: "var(--primary)" }}>VAULT CONSOLE</h2>
            <p style={{ fontSize: "9px", color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "1px", marginTop: "5px", fontWeight: "700" }}>Apex Backoffice Operations</p>
          </div>
          
          {(Object.keys({
            dashboard: "Dashboard Statistics",
            products: "Products (CRUD)",
            categories: "Disciplines (CRUD)",
            orders: "Orders Ledger",
            inventory: "Inventory Controls",
            inquiries: `Customer Inquiries (${pendingInquiriesCount})`,
            content: "Website Content Editor"
          }) as AdminTab[]).map(tab => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab)
                setSelectedOrder(null)
                setSelectedInquiry(null)
                setIsAddingProduct(false)
                setIsAddingCategory(false)
                setEditingProduct(null)
                setEditingCategory(null)
              }}
              style={{
                background: activeTab === tab ? "var(--muted)" : "none",
                border: "none",
                borderLeft: activeTab === tab ? "4px solid var(--primary)" : "4px solid transparent",
                padding: "12px 20px",
                color: activeTab === tab ? "var(--primary)" : "var(--muted-foreground)",
                textAlign: "left",
                cursor: "pointer",
                fontSize: "12px",
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                transition: "all 0.3s",
                fontWeight: activeTab === tab ? "700" : "500",
                fontFamily: "var(--display)"
              }}
            >
              {tab === "dashboard" && "Dashboard Statistics"}
              {tab === "products" && "Equipment CRUD"}
              {tab === "categories" && "Disciplines CRUD"}
              {tab === "orders" && "Orders Ledger"}
              {tab === "inventory" && "Stock Controls"}
              {tab === "inquiries" && `Athlete Inquiries (${pendingInquiriesCount})`}
              {tab === "content" && "Showroom Content"}
            </button>
          ))}
        </aside>

        {/* Admin Tab Content Area */}
        <main style={{ flex: 1, padding: "40px", backgroundColor: "var(--background)" }}>
          
          {/* DASHBOARD TAB */}
          {activeTab === "dashboard" && (
            <div>
              <h3 style={{ fontSize: "20px", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "30px", fontStyle: "italic" }}>Dashboard Summary</h3>
              
              {/* Stats Widgets */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px", marginBottom: "40px" }}>
                <div style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px", padding: "25px", boxShadow: "0 4px 6px rgba(0,0,0,0.02)" }}>
                  <span style={{ fontSize: "10px", color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "1px", fontWeight: "700" }}>Total Settled Revenue</span>
                  <h4 style={{ fontSize: "28px", fontWeight: "800", color: "var(--foreground)", marginTop: "8px", fontFamily: "var(--display)" }}>₹{totalSales.toLocaleString()}</h4>
                </div>
                <div style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px", padding: "25px", boxShadow: "0 4px 6px rgba(0,0,0,0.02)" }}>
                  <span style={{ fontSize: "10px", color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "1px", fontWeight: "700" }}>Placed Bookings</span>
                  <h4 style={{ fontSize: "28px", fontWeight: "800", color: "var(--foreground)", marginTop: "8px", fontFamily: "var(--display)" }}>{totalOrdersCount}</h4>
                </div>
                <div style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px", padding: "25px", boxShadow: "0 4px 6px rgba(0,0,0,0.02)" }}>
                  <span style={{ fontSize: "10px", color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "1px", fontWeight: "700" }}>Unique Athletes</span>
                  <h4 style={{ fontSize: "28px", fontWeight: "800", color: "var(--foreground)", marginTop: "8px", fontFamily: "var(--display)" }}>{uniqueCustomers}</h4>
                </div>
                <div style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px", padding: "25px", boxShadow: "0 4px 6px rgba(0,0,0,0.02)", borderLeft: lowStockProducts.length > 0 ? "3px solid var(--primary)" : "1px solid var(--border)" }}>
                  <span style={{ fontSize: "10px", color: lowStockProducts.length > 0 ? "var(--primary)" : "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "1px", fontWeight: "700" }}>Low Stock Gear</span>
                  <h4 style={{ fontSize: "28px", fontWeight: "800", color: lowStockProducts.length > 0 ? "var(--primary)" : "var(--foreground)", marginTop: "8px", fontFamily: "var(--display)" }}>{lowStockProducts.length}</h4>
                </div>
              </div>

              {/* Charts grid */}
              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "30px", marginBottom: "40px", flexWrap: "wrap" }}>
                {/* Sales Chart */}
                <div style={{ backgroundColor: "var(--card)", padding: "30px", border: "1px solid var(--border)", borderRadius: "8px" }}>
                  <h4 style={{ fontSize: "14px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "20px", fontStyle: "italic" }}>Weekly Sales Revenue Trend (₹)</h4>
                  <div style={{ width: "100%", height: "250px" }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={salesChartData}>
                        <defs>
                          <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.4}/>
                            <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={11} />
                        <YAxis stroke="var(--muted-foreground)" fontSize={11} />
                        <Tooltip />
                        <Area type="monotone" dataKey="Sales" stroke="var(--primary)" fillOpacity={1} fill="url(#colorSales)" strokeWidth={2} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Categories share */}
                <div style={{ backgroundColor: "var(--card)", padding: "30px", border: "1px solid var(--border)", borderRadius: "8px" }}>
                  <h4 style={{ fontSize: "14px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "20px", fontStyle: "italic" }}>Category Distribution</h4>
                  <div style={{ width: "100%", height: "180px" }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieData}
                          cx="50%"
                          cy="50%"
                          innerRadius={50}
                          outerRadius={70}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  {/* Legend */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "11px", marginTop: "10px" }}>
                    {pieData.map((cat, idx) => (
                      <div key={idx} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <div style={{ width: "12px", height: "12px", borderRadius: "50%", backgroundColor: COLORS[idx % COLORS.length] }} />
                        <span style={{ color: "var(--muted-foreground)" }}>{cat.name} ({cat.value} items)</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent Orders Table */}
              <div style={{ backgroundColor: "var(--card)", padding: "30px", border: "1px solid var(--border)", borderRadius: "8px" }}>
                <h4 style={{ fontSize: "14px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "20px", fontStyle: "italic" }}>Recent Registered Roster Bookings</h4>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px", textAlign: "left" }}>
                    <thead>
                      <tr style={{ borderBottom: "1px solid var(--border)", color: "var(--muted-foreground)", textTransform: "uppercase" }}>
                        <th style={{ padding: "10px" }}>Order ID</th>
                        <th style={{ padding: "10px" }}>Customer Name</th>
                        <th style={{ padding: "10px" }}>Discipline</th>
                        <th style={{ padding: "10px" }}>Order Total</th>
                        <th style={{ padding: "10px" }}>Status</th>
                        <th style={{ padding: "10px" }}>Payment Ref</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.slice(0, 5).map(o => (
                        <tr key={o.id} style={{ borderBottom: "1px solid var(--border)", color: "var(--muted-foreground)" }}>
                          <td style={{ padding: "12px 10px", fontWeight: "700", color: "var(--foreground)" }}>{o.id}</td>
                          <td style={{ padding: "12px 10px", color: "var(--foreground)" }}>{o.customerName}</td>
                          <td style={{ padding: "12px 10px" }}>{o.vehicleModel}</td>
                          <td style={{ padding: "12px 10px", fontWeight: "700", color: "var(--foreground)" }}>₹{o.total.toLocaleString()}</td>
                          <td style={{ padding: "12px 10px" }}>
                            <span style={{
                              backgroundColor: o.status === "Delivered" ? "#e6ffe6" : o.status === "Out for Delivery" ? "#e6f2ff" : "#fff2e6",
                              color: o.status === "Delivered" ? "green" : o.status === "Out for Delivery" ? "blue" : "orange",
                              padding: "2px 8px",
                              borderRadius: "4px",
                              fontSize: "9px",
                              fontWeight: "700",
                              textTransform: "uppercase"
                            }}>
                              {o.status}
                            </span>
                          </td>
                          <td style={{ padding: "12px 10px" }}>{o.paymentReference}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* PRODUCTS TAB (CRUD) */}
          {activeTab === "products" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
                <h3 style={{ fontSize: "20px", letterSpacing: "2.5px", textTransform: "uppercase", fontStyle: "italic" }}>Showroom Equipment CRUD</h3>
                {!isAddingProduct && !editingProduct && (
                  <button 
                    onClick={() => {
                      setIsAddingProduct(true)
                      setEditingProduct(null)
                    }} 
                    className="btn" 
                    style={{ padding: "10px 20px", fontSize: "11px" }}
                  >
                    + Add New Gear
                  </button>
                )}
              </div>

              {/* Form for Add/Edit */}
              {(isAddingProduct || editingProduct) && (
                <div style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px", padding: "35px", marginBottom: "40px" }}>
                  <h4 style={{ fontSize: "16px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "25px", color: "var(--foreground)", fontStyle: "italic" }}>
                    {editingProduct ? `Edit Equipment: ${editingProduct.sku}` : "Register New Athletic Gear"}
                  </h4>
                  <form onSubmit={handleProductSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "var(--muted-foreground)", marginBottom: "5px", fontWeight: "700" }}>Equipment Name *</label>
                        <input type="text" value={prodForm.name} onChange={(e) => setProdForm({ ...prodForm, name: e.target.value })} required style={{ width: "100%", padding: "10px", border: "1px solid var(--border)", borderRadius: "4px", fontSize: "13px", backgroundColor: "var(--background)", color: "var(--foreground)" }} />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "var(--muted-foreground)", marginBottom: "5px", fontWeight: "700" }}>SKU Code *</label>
                        <input type="text" value={prodForm.sku} onChange={(e) => setProdForm({ ...prodForm, sku: e.target.value })} required style={{ width: "100%", padding: "10px", border: "1px solid var(--border)", borderRadius: "4px", fontSize: "13px", backgroundColor: "var(--background)", color: "var(--foreground)" }} />
                      </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px" }}>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "var(--muted-foreground)", marginBottom: "5px", fontWeight: "700" }}>Price (₹) *</label>
                        <input type="number" value={prodForm.price} onChange={(e) => setProdForm({ ...prodForm, price: parseFloat(e.target.value) || 0 })} required min={1} style={{ width: "100%", padding: "10px", border: "1px solid var(--border)", borderRadius: "4px", fontSize: "13px", backgroundColor: "var(--background)", color: "var(--foreground)" }} />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "var(--muted-foreground)", marginBottom: "5px", fontWeight: "700" }}>Available Vault Stock *</label>
                        <input type="number" value={prodForm.stock} onChange={(e) => setProdForm({ ...prodForm, stock: parseInt(e.target.value) || 0 })} required min={0} style={{ width: "100%", padding: "10px", border: "1px solid var(--border)", borderRadius: "4px", fontSize: "13px", backgroundColor: "var(--background)", color: "var(--foreground)" }} />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "var(--muted-foreground)", marginBottom: "5px", fontWeight: "700" }}>Discipline Category</label>
                        <select value={prodForm.category} onChange={(e) => setProdForm({ ...prodForm, category: e.target.value })} style={{ width: "100%", padding: "10px", border: "1px solid var(--border)", borderRadius: "4px", fontSize: "13px", backgroundColor: "var(--background)", color: "var(--foreground)" }}>
                          {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                        </select>
                      </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px" }}>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "var(--muted-foreground)", marginBottom: "5px", fontWeight: "700" }}>Manufacturer Brand</label>
                        <select value={prodForm.brand} onChange={(e) => setProdForm({ ...prodForm, brand: e.target.value })} style={{ width: "100%", padding: "10px", border: "1px solid var(--border)", borderRadius: "4px", fontSize: "13px", backgroundColor: "var(--background)", color: "var(--foreground)" }}>
                          <option value="Apex">Apex</option>
                          <option value="Predator">Predator</option>
                          <option value="Pulse">Pulse</option>
                          <option value="Solid">Solid</option>
                          <option value="Velocity">Velocity</option>
                          <option value="Ultra-Fit">Ultra-Fit</option>
                        </select>
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "var(--muted-foreground)", marginBottom: "5px", fontWeight: "700" }}>Core Fabric / Material</label>
                        <input type="text" value={prodForm.material} onChange={(e) => setProdForm({ ...prodForm, material: e.target.value })} placeholder="e.g. English Willow / PEBA Foam" style={{ width: "100%", padding: "10px", border: "1px solid var(--border)", borderRadius: "4px", fontSize: "13px", backgroundColor: "var(--background)", color: "var(--foreground)" }} />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "var(--muted-foreground)", marginBottom: "5px", fontWeight: "700" }}>Initial Star Rating (0-5)</label>
                        <input type="number" step="0.1" value={prodForm.rating} onChange={(e) => setProdForm({ ...prodForm, rating: parseFloat(e.target.value) || 0 })} min={0} max={5} style={{ width: "100%", padding: "10px", border: "1px solid var(--border)", borderRadius: "4px", fontSize: "13px", backgroundColor: "var(--background)", color: "var(--foreground)" }} />
                      </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px" }}>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "var(--muted-foreground)", marginBottom: "5px", fontWeight: "700" }}>Sizing Dimensions</label>
                        <input type="text" value={prodForm.dimensions} onChange={(e) => setProdForm({ ...prodForm, dimensions: e.target.value })} placeholder="e.g. Size 5 / US 9" style={{ width: "100%", padding: "10px", border: "1px solid var(--border)", borderRadius: "4px", fontSize: "13px", backgroundColor: "var(--background)", color: "var(--foreground)" }} />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "var(--muted-foreground)", marginBottom: "5px", fontWeight: "700" }}>Item Weight</label>
                        <input type="text" value={prodForm.weight} onChange={(e) => setProdForm({ ...prodForm, weight: e.target.value })} placeholder="e.g. 430g / 20kg Pair" style={{ width: "100%", padding: "10px", border: "1px solid var(--border)", borderRadius: "4px", fontSize: "13px", backgroundColor: "var(--background)", color: "var(--foreground)" }} />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "var(--muted-foreground)", marginBottom: "5px", fontWeight: "700" }}>Apex Warranty Term</label>
                        <input type="text" value={prodForm.warranty} onChange={(e) => setProdForm({ ...prodForm, warranty: e.target.value })} placeholder="e.g. 1 Year Guarantee" style={{ width: "100%", padding: "10px", border: "1px solid var(--border)", borderRadius: "4px", fontSize: "13px", backgroundColor: "var(--background)", color: "var(--foreground)" }} />
                      </div>
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "var(--muted-foreground)", marginBottom: "5px", fontWeight: "700" }}>Intended Level / Target Use</label>
                      <input type="text" value={prodForm.intendedUse} onChange={(e) => setProdForm({ ...prodForm, intendedUse: e.target.value })} placeholder="e.g. Professional Match Play / Strength Training" style={{ width: "100%", padding: "10px", border: "1px solid var(--border)", borderRadius: "4px", fontSize: "13px", backgroundColor: "var(--background)", color: "var(--foreground)" }} />
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "var(--muted-foreground)", marginBottom: "5px", fontWeight: "700" }}>Image Cover URL Link</label>
                      <input type="text" value={prodForm.image} onChange={(e) => setProdForm({ ...prodForm, image: e.target.value })} placeholder="Copy an unsplash image link" style={{ width: "100%", padding: "10px", border: "1px solid var(--border)", borderRadius: "4px", fontSize: "13px", backgroundColor: "var(--background)", color: "var(--foreground)" }} />
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "var(--muted-foreground)", marginBottom: "5px", fontWeight: "700" }}>Item Features / Description</label>
                      <textarea value={prodForm.description} onChange={(e) => setProdForm({ ...prodForm, description: e.target.value })} rows={4} style={{ width: "100%", padding: "10px", border: "1px solid var(--border)", borderRadius: "4px", fontSize: "13px", resize: "vertical", backgroundColor: "var(--background)", color: "var(--foreground)" }} />
                    </div>

                    <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                      <input type="checkbox" checked={prodForm.featured} id="featured" onChange={(e) => setProdForm({ ...prodForm, featured: e.target.checked })} style={{ accentColor: "var(--primary)" }} />
                      <label htmlFor="featured" style={{ fontSize: "12px", fontFamily: "var(--sans)", color: "var(--foreground)" }}>Feature in Signature Series Rows on Homepage</label>
                    </div>

                    <div style={{ display: "flex", gap: "15px", marginTop: "10px" }}>
                      <button type="submit" className="btn" style={{ padding: "12px 30px", fontSize: "11px" }}>
                        {editingProduct ? "Save Changes" : "Register Product"}
                      </button>
                      <button 
                        type="button" 
                        onClick={() => {
                          setIsAddingProduct(false)
                          setEditingProduct(null)
                          setProdForm({
                            name: "", price: 0, sku: "", category: "Football", stock: 10,
                            description: "", image: "", material: "Thermo-Bonded PU", brand: "Apex",
                            intendedUse: "Professional Match Play", rating: 4.8, dimensions: "", weight: "", warranty: "1 Year", featured: false
                          })
                        }}
                        style={{
                          background: "none", border: "1px solid var(--border)", borderRadius: "4px", padding: "12px 30px", fontSize: "11px", cursor: "pointer", fontFamily: "var(--sans)", textTransform: "uppercase", color: "var(--foreground)"
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Products Table list */}
              <div style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px", padding: "20px" }}>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px", textAlign: "left" }}>
                    <thead>
                      <tr style={{ borderBottom: "1px solid var(--border)", color: "var(--muted-foreground)", textTransform: "uppercase" }}>
                        <th style={{ padding: "10px" }}>Cover</th>
                        <th style={{ padding: "10px" }}>Name / SKU</th>
                        <th style={{ padding: "10px" }}>Category</th>
                        <th style={{ padding: "10px" }}>Price</th>
                        <th style={{ padding: "10px" }}>Stock</th>
                        <th style={{ padding: "10px" }}>Material</th>
                        <th style={{ padding: "10px", textAlign: "right" }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map(p => (
                        <tr key={p.id} style={{ borderBottom: "1px solid var(--border)", color: "var(--muted-foreground)" }}>
                          <td style={{ padding: "10px" }}>
                            <img src={p.image} alt={p.name} style={{ width: "40px", height: "45px", objectFit: "cover", borderRadius: "4px", border: "1px solid var(--border)" }} />
                          </td>
                          <td style={{ padding: "10px" }}>
                            <div style={{ fontWeight: "700", color: "var(--foreground)" }}>{p.name}</div>
                            <div style={{ color: "var(--muted-foreground)", fontSize: "10px", marginTop: "2px" }}>{p.sku} | Brand: {p.brand}</div>
                          </td>
                          <td style={{ padding: "10px" }}>{p.category}</td>
                          <td style={{ padding: "10px", color: "var(--foreground)", fontWeight: "700" }}>₹{p.price.toLocaleString()}</td>
                          <td style={{ padding: "10px" }}>
                            <span style={{ color: p.stock <= 5 ? "red" : "inherit", fontWeight: p.stock <= 5 ? "700" : "500" }}>
                              {p.stock} pcs {p.stock <= 5 && "(Low)"}
                            </span>
                          </td>
                          <td style={{ padding: "10px" }}>{p.material}</td>
                          <td style={{ padding: "10px", textAlign: "right" }}>
                            <button 
                              onClick={() => {
                                setEditingProduct(p)
                                setProdForm({ ...p })
                                setIsAddingProduct(false)
                              }}
                              style={{ background: "none", border: "none", color: "var(--primary)", cursor: "pointer", marginRight: "12px", textDecoration: "underline", fontSize: "11px", fontWeight: "700" }}
                            >
                              Edit
                            </button>
                            <button 
                              onClick={() => {
                                if (confirm(`Are you sure you want to delete product "${p.sku}"?`)) {
                                  deleteProduct(p.id)
                                  toast.success("Product deleted successfully.")
                                }
                              }}
                              style={{ background: "none", border: "none", color: "red", cursor: "pointer", textDecoration: "underline", fontSize: "11px" }}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* SITE DISCIPLINE CATEGORIES (CRUD) */}
          {activeTab === "categories" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
                <h3 style={{ fontSize: "20px", letterSpacing: "2px", textTransform: "uppercase", fontStyle: "italic" }}>Product Disciplines CRUD</h3>
                {!isAddingCategory && !editingCategory && (
                  <button 
                    onClick={() => {
                      setIsAddingCategory(true)
                      setEditingCategory(null)
                    }} 
                    className="btn" 
                    style={{ padding: "10px 20px", fontSize: "11px" }}
                  >
                    + Add Discipline
                  </button>
                )}
              </div>

              {/* Form Add/Edit */}
              {(isAddingCategory || editingCategory) && (
                <div style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px", padding: "35px", marginBottom: "40px" }}>
                  <h4 style={{ fontSize: "16px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "25px", color: "var(--foreground)", fontStyle: "italic" }}>
                    {editingCategory ? `Edit Discipline: ${editingCategory.name}` : "Create Discipline Catalog"}
                  </h4>
                  <form onSubmit={handleCategorySubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "var(--muted-foreground)", marginBottom: "5px", fontWeight: "700" }}>Discipline Name *</label>
                      <input type="text" value={catForm.name} onChange={(e) => setCatForm({ ...catForm, name: e.target.value })} required style={{ width: "100%", padding: "10px", border: "1px solid var(--border)", borderRadius: "4px", fontSize: "13px", backgroundColor: "var(--background)", color: "var(--foreground)" }} />
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "var(--muted-foreground)", marginBottom: "5px", fontWeight: "700" }}>Discipline Tagline Description</label>
                      <textarea value={catForm.description} onChange={(e) => setCatForm({ ...catForm, description: e.target.value })} rows={3} style={{ width: "100%", padding: "10px", border: "1px solid var(--border)", borderRadius: "4px", fontSize: "13px", resize: "vertical", backgroundColor: "var(--background)", color: "var(--foreground)" }} />
                    </div>

                    <div style={{ display: "flex", gap: "15px" }}>
                      <button type="submit" className="btn" style={{ padding: "12px 30px", fontSize: "11px" }}>
                        {editingCategory ? "Update Discipline" : "Register Discipline"}
                      </button>
                      <button 
                        type="button" 
                        onClick={() => {
                          setIsAddingCategory(false)
                          setEditingCategory(null)
                          setCatForm({ name: "", description: "" })
                        }}
                        style={{
                          background: "none", border: "1px solid var(--border)", borderRadius: "4px", padding: "12px 30px", fontSize: "11px", cursor: "pointer", fontFamily: "var(--sans)", color: "var(--foreground)"
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Categories Table list */}
              <div style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px", padding: "20px" }}>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px", textAlign: "left" }}>
                    <thead>
                      <tr style={{ borderBottom: "1px solid var(--border)", color: "var(--muted-foreground)", textTransform: "uppercase" }}>
                        <th style={{ padding: "10px" }}>Discipline Name</th>
                        <th style={{ padding: "10px" }}>Description</th>
                        <th style={{ padding: "10px", textAlign: "right" }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {categories.map(c => (
                        <tr key={c.id} style={{ borderBottom: "1px solid var(--border)", color: "var(--muted-foreground)" }}>
                          <td style={{ padding: "15px 10px", fontWeight: "700", color: "var(--foreground)" }}>{c.name}</td>
                          <td style={{ padding: "15px 10px", color: "var(--muted-foreground)" }}>{c.description}</td>
                          <td style={{ padding: "15px 10px", textAlign: "right" }}>
                            <button 
                              onClick={() => {
                                setEditingCategory(c)
                                setCatForm({ name: c.name, description: c.description })
                                setIsAddingCategory(false)
                              }}
                              style={{ background: "none", border: "none", color: "var(--primary)", cursor: "pointer", marginRight: "12px", textDecoration: "underline", fontSize: "11px", fontWeight: "700" }}
                            >
                              Edit
                            </button>
                            <button 
                              onClick={() => {
                                if (confirm(`Are you sure you want to delete discipline "${c.name}"?`)) {
                                  deleteCategory(c.id)
                                  toast.success("Discipline deleted.")
                                }
                              }}
                              style={{ background: "none", border: "none", color: "red", cursor: "pointer", textDecoration: "underline", fontSize: "11px" }}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ORDERS LEDGER TAB */}
          {activeTab === "orders" && (
            <div>
              <h3 style={{ fontSize: "20px", letterSpacing: "2.5px", textTransform: "uppercase", marginBottom: "30px", fontStyle: "italic" }}>Orders Ledger Shipping Statuses</h3>
              
              {/* Order Status Update Card */}
              {selectedOrder && (
                <div style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px", padding: "35px", marginBottom: "40px" }}>
                  <h4 style={{ fontSize: "16px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "20px", color: "var(--foreground)", fontStyle: "italic" }}>
                    Manage Order: {selectedOrder.id}
                  </h4>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "30px", fontSize: "12px", fontFamily: "var(--sans)", color: "var(--muted-foreground)", marginBottom: "25px" }}>
                    <div>
                      <p style={{ marginBottom: "5px" }}><strong>Customer Athlete:</strong> {selectedOrder.customerName} ({selectedOrder.customerEmail})</p>
                      <p style={{ marginBottom: "5px" }}><strong>Phone:</strong> {selectedOrder.customerPhone}</p>
                      <p style={{ marginBottom: "5px" }}><strong>Sporting Focus:</strong> {selectedOrder.vehicleModel}</p>
                      <p><strong>Deliver To:</strong> {selectedOrder.customerAddress}</p>
                    </div>
                    <div>
                      <p style={{ marginBottom: "5px" }}><strong>Invoice Total:</strong> ${selectedOrder.total.toLocaleString()} ({selectedOrder.paymentStatus})</p>
                      <p style={{ marginBottom: "5px" }}><strong>Auth Reference:</strong> {selectedOrder.paymentReference} ({selectedOrder.paymentMethod})</p>
                      <p><strong>Tracking Status:</strong> <strong style={{ color: "var(--primary)" }}>{selectedOrder.status}</strong></p>
                    </div>
                  </div>

                  <div style={{ borderTop: "1px solid var(--border)", paddingTop: "20px", display: "flex", gap: "25px", flexWrap: "wrap", alignItems: "flex-end" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "10px", textTransform: "uppercase", color: "var(--muted-foreground)", marginBottom: "8px", fontWeight: "700" }}>Update Shipping Status</label>
                      <select 
                        value={newOrderStatus} 
                        onChange={(e) => setNewOrderStatus(e.target.value as any)} 
                        style={{ padding: "8px", border: "1px solid var(--border)", borderRadius: "4px", fontSize: "12px", width: "180px", backgroundColor: "var(--background)", color: "var(--foreground)" }}
                      >
                        <option value="Placed">Placed</option>
                        <option value="Processing">Processing Vault Floor</option>
                        <option value="Dispatched">Dispatched Hub</option>
                        <option value="Out for Delivery">Out for Delivery</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </div>

                    <div style={{ flex: 1, minWidth: "250px" }}>
                      <label style={{ display: "block", fontSize: "10px", textTransform: "uppercase", color: "var(--muted-foreground)", marginBottom: "8px", fontWeight: "700" }}>Tracking Log Update Note (optional)</label>
                      <input 
                        type="text" 
                        value={newOrderTrackingNote} 
                        onChange={(e) => setNewOrderTrackingNote(e.target.value)} 
                        placeholder="e.g., Package dispatched via DHL Express." 
                        style={{ width: "100%", padding: "10px", border: "1px solid var(--border)", borderRadius: "4px", fontSize: "12px", backgroundColor: "var(--background)", color: "var(--foreground)" }}
                      />
                    </div>

                    <div style={{ display: "flex", gap: "10px" }}>
                      <button 
                        type="button" 
                        onClick={() => handleUpdateOrder(selectedOrder.id)} 
                        className="btn" 
                        style={{ padding: "10px 20px", fontSize: "11px" }}
                      >
                        Save Status
                      </button>
                      <button 
                        type="button" 
                        onClick={() => setSelectedOrder(null)} 
                        style={{ background: "none", border: "1px solid var(--border)", borderRadius: "4px", padding: "10px 20px", fontSize: "11px", cursor: "pointer", fontFamily: "var(--sans)", color: "var(--foreground)" }}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Orders Table */}
              <div style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px", padding: "20px" }}>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px", textAlign: "left" }}>
                    <thead>
                      <tr style={{ borderBottom: "1px solid var(--border)", color: "var(--muted-foreground)", textTransform: "uppercase" }}>
                        <th style={{ padding: "10px" }}>Order ID</th>
                        <th style={{ padding: "10px" }}>Customer / Date</th>
                        <th style={{ padding: "10px" }}>Discipline</th>
                        <th style={{ padding: "10px" }}>Subtotal</th>
                        <th style={{ padding: "10px" }}>Grand Total</th>
                        <th style={{ padding: "10px" }}>Shipping Status</th>
                        <th style={{ padding: "10px" }}>Payment details</th>
                        <th style={{ padding: "10px", textAlign: "right" }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map(o => (
                        <tr key={o.id} style={{ borderBottom: "1px solid var(--border)", color: "var(--muted-foreground)" }}>
                          <td style={{ padding: "15px 10px", fontWeight: "700", color: "var(--foreground)" }}>{o.id}</td>
                          <td style={{ padding: "15px 10px" }}>
                            <div style={{ color: "var(--foreground)", fontWeight: "600" }}>{o.customerName}</div>
                            <div style={{ fontSize: "10px", color: "var(--muted-foreground)", marginTop: "2px" }}>{new Date(o.createdAt).toLocaleDateString()}</div>
                          </td>
                          <td style={{ padding: "15px 10px" }}>{o.vehicleModel}</td>
                          <td style={{ padding: "15px 10px" }}>${o.subtotal.toLocaleString()}</td>
                          <td style={{ padding: "15px 10px", fontWeight: "700", color: "var(--foreground)" }}>${o.total.toLocaleString()}</td>
                          <td style={{ padding: "15px 10px" }}>
                            <span style={{
                              backgroundColor: o.status === "Delivered" ? "#e6ffe6" : o.status === "Out for Delivery" ? "#e6f2ff" : "#fff2e6",
                              color: o.status === "Delivered" ? "green" : o.status === "Out for Delivery" ? "blue" : "orange",
                              padding: "2px 8px",
                              borderRadius: "4px",
                              fontSize: "9px",
                              fontWeight: "700",
                              textTransform: "uppercase"
                            }}>
                              {o.status}
                            </span>
                          </td>
                          <td style={{ padding: "15px 10px" }}>
                            <div style={{ fontWeight: "700", color: "var(--foreground)" }}>{o.paymentReference}</div>
                            <div style={{ fontSize: "10px", color: "var(--muted-foreground)", marginTop: "2px" }}>{o.paymentMethod}</div>
                          </td>
                          <td style={{ padding: "15px 10px", textAlign: "right" }}>
                            <button 
                              onClick={() => {
                                setSelectedOrder(o)
                                setNewOrderStatus(o.status)
                                setNewOrderTrackingNote("")
                              }}
                              style={{ background: "none", border: "none", color: "var(--primary)", cursor: "pointer", textDecoration: "underline", fontSize: "11px", fontWeight: "700" }}
                            >
                              Update Status
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* INVENTORY STOCK CONTROL TAB */}
          {activeTab === "inventory" && (
            <div>
              <h3 style={{ fontSize: "20px", letterSpacing: "2.5px", textTransform: "uppercase", marginBottom: "30px", fontStyle: "italic" }}>Inventory & Stock Controls</h3>
              
              <div style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px", padding: "20px" }}>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px", textAlign: "left" }}>
                    <thead>
                      <tr style={{ borderBottom: "1px solid var(--border)", color: "var(--muted-foreground)", textTransform: "uppercase" }}>
                        <th style={{ padding: "10px" }}>SKU Code</th>
                        <th style={{ padding: "10px" }}>Equipment Item Description</th>
                        <th style={{ padding: "10px" }}>Category</th>
                        <th style={{ padding: "10px" }}>Unit Price</th>
                        <th style={{ padding: "10px", textAlign: "center" }}>Stock Level</th>
                        <th style={{ padding: "10px", textAlign: "right", width: "220px" }}>Adjust Inventory</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map(p => (
                        <tr key={p.id} style={{ borderBottom: "1px solid var(--border)", color: "var(--muted-foreground)" }}>
                          <td style={{ padding: "12px 10px", fontWeight: "700", color: "var(--foreground)" }}>{p.sku}</td>
                          <td style={{ padding: "12px 10px", color: "var(--foreground)" }}>{p.name}</td>
                          <td style={{ padding: "12px 10px" }}>{p.category}</td>
                          <td style={{ padding: "12px 10px", fontWeight: "700", color: "var(--foreground)" }}>₹{p.price.toLocaleString()}</td>
                          <td style={{ padding: "12px 10px", textAlign: "center" }}>
                            {p.stock <= 5 ? (
                              <span style={{ color: "#ef4444", backgroundColor: "rgba(239,68,68,0.1)", padding: "4px 8px", borderRadius: "4px", fontWeight: "700", fontSize: "10px", display: "inline-block" }}>
                                {p.stock} (LOW STOCK)
                              </span>
                            ) : (
                              <span style={{ color: "green", fontWeight: "700" }}>{p.stock} pcs</span>
                            )}
                          </td>
                          <td style={{ padding: "12px 10px", textAlign: "right" }}>
                            <div style={{ display: "flex", gap: "5px", justifyContent: "flex-end" }}>
                              <button 
                                onClick={() => {
                                  updateProduct(p.id, { stock: Math.max(0, p.stock - 1) })
                                  toast.info(`Stock decreased for SKU: ${p.sku}`)
                                }}
                                style={{ padding: "4px 10px", border: "1px solid var(--border)", borderRadius: "4px", backgroundColor: "var(--muted)", cursor: "pointer", fontSize: "11px", color: "var(--foreground)" }}
                              >
                                -1
                              </button>
                              <button 
                                onClick={() => {
                                  updateProduct(p.id, { stock: p.stock + 5 })
                                  toast.success(`Restocked 5 units for SKU: ${p.sku}`)
                                }}
                                style={{ padding: "4px 10px", border: "1px solid var(--border)", borderRadius: "4px", backgroundColor: "rgba(204,255,0,0.1)", cursor: "pointer", fontSize: "11px", color: "var(--foreground)" }}
                              >
                                +5 Restock
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* CUSTOMER ATHLETE INQUIRIES TAB */}
          {activeTab === "inquiries" && (
            <div>
              <h3 style={{ fontSize: "20px", letterSpacing: "2.5px", textTransform: "uppercase", marginBottom: "30px", fontStyle: "italic" }}>Athlete Inquiries & Custom Inquiries</h3>

              {selectedInquiry && (
                <div style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px", padding: "35px", marginBottom: "40px" }}>
                  <h4 style={{ fontSize: "16px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "15px", color: "var(--foreground)", fontStyle: "italic" }}>
                    Inquiry Detail: {selectedInquiry.id}
                  </h4>
                  <div style={{ fontSize: "13px", fontFamily: "var(--sans)", color: "var(--muted-foreground)", borderBottom: "1px solid var(--border)", paddingBottom: "20px", marginBottom: "25px" }}>
                    <p style={{ marginBottom: "8px" }}><strong>Customer Athlete:</strong> {selectedInquiry.name}</p>
                    <p style={{ marginBottom: "8px" }}><strong>Email Address:</strong> {selectedInquiry.email} | <strong>Phone:</strong> {selectedInquiry.phone}</p>
                    <p style={{ marginBottom: "8px" }}><strong>Subject focus:</strong> {selectedInquiry.subject}</p>
                    <p style={{ marginTop: "15px", backgroundColor: "var(--background)", padding: "15px", fontStyle: "italic", borderLeft: "3px solid var(--primary)", color: "var(--foreground)", lineHeight: "1.6" }}>
                      &quot;{selectedInquiry.message}&quot;
                    </p>
                  </div>

                  <form onSubmit={(e) => { e.preventDefault(); handleResolveInquiry(selectedInquiry.id); }} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "10px", textTransform: "uppercase", color: "var(--muted-foreground)", marginBottom: "8px", fontWeight: "700" }}>Inquiry Correspondence Notes</label>
                      <textarea 
                        value={inquiryNotes} 
                        onChange={(e) => setInquiryNotes(e.target.value)} 
                        rows={3} 
                        placeholder="e.g. Discussed custom English willow edge specifications and customized to 2.8 lbs..." 
                        required 
                        style={{ width: "100%", padding: "10px", border: "1px solid var(--border)", borderRadius: "4px", fontSize: "12px", resize: "vertical", backgroundColor: "var(--background)", color: "var(--foreground)" }}
                      />
                    </div>

                    <div style={{ display: "flex", gap: "10px" }}>
                      <button type="submit" className="btn" style={{ padding: "10px 20px", fontSize: "11px" }}>
                        Mark Resolved
                      </button>
                      <button 
                        type="button" 
                        onClick={() => setSelectedInquiry(null)} 
                        style={{ background: "none", border: "1px solid var(--border)", borderRadius: "4px", padding: "10px 20px", fontSize: "11px", cursor: "pointer", fontFamily: "var(--sans)", color: "var(--foreground)" }}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              )}

              <div style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px", padding: "20px" }}>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px", textAlign: "left" }}>
                    <thead>
                      <tr style={{ borderBottom: "1px solid var(--border)", color: "var(--muted-foreground)", textTransform: "uppercase" }}>
                        <th style={{ padding: "10px" }}>Inquiry ID</th>
                        <th style={{ padding: "10px" }}>Customer / Date</th>
                        <th style={{ padding: "10px" }}>Subject Summary</th>
                        <th style={{ padding: "10px" }}>Status</th>
                        <th style={{ padding: "10px" }}>Resolution Notes</th>
                        <th style={{ padding: "10px", textAlign: "right" }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {inquiries.map(i => (
                        <tr key={i.id} style={{ borderBottom: "1px solid var(--border)", color: "var(--muted-foreground)" }}>
                          <td style={{ padding: "15px 10px", fontWeight: "700", color: "var(--foreground)" }}>{i.id}</td>
                          <td style={{ padding: "15px 10px" }}>
                            <div style={{ color: "var(--foreground)", fontWeight: "600" }}>{i.name}</div>
                            <div style={{ fontSize: "10px", color: "var(--muted-foreground)", marginTop: "2px" }}>{new Date(i.createdAt).toLocaleDateString()}</div>
                          </td>
                          <td style={{ padding: "15px 10px" }}>
                            <div style={{ fontWeight: "700", color: "var(--foreground)" }}>{i.subject}</div>
                            <div style={{ fontSize: "11px", color: "var(--muted-foreground)", marginTop: "3px", maxWidth: "250px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                              {i.message}
                            </div>
                          </td>
                          <td style={{ padding: "15px 10px" }}>
                            <span style={{
                              backgroundColor: i.status === "Resolved" ? "#e6ffe6" : "#fff2e6",
                              color: i.status === "Resolved" ? "green" : "orange",
                              padding: "2px 8px",
                              borderRadius: "4px",
                              fontSize: "9px",
                              fontWeight: "700",
                              textTransform: "uppercase"
                            }}>
                              {i.status}
                            </span>
                          </td>
                          <td style={{ padding: "15px 10px", color: "var(--muted-foreground)", maxWidth: "200px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                            {i.adminNotes || "—"}
                          </td>
                          <td style={{ padding: "15px 10px", textAlign: "right" }}>
                            <button 
                              onClick={() => {
                                setSelectedInquiry(i)
                                setInquiryNotes(i.adminNotes || "")
                              }}
                              style={{ background: "none", border: "none", color: "var(--primary)", cursor: "pointer", textDecoration: "underline", fontSize: "11px", fontWeight: "700" }}
                            >
                              Detail & Reply
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* SITE CONTENT TAB */}
          {activeTab === "content" && (
            <div>
              <h3 style={{ fontSize: "20px", letterSpacing: "2.5px", textTransform: "uppercase", marginBottom: "30px", fontStyle: "italic" }}>Showroom Landing Page Editor</h3>
              
              <div style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px", padding: "35px" }}>
                <form onSubmit={handleSaveContent} style={{ display: "flex", flexDirection: "column", gap: "25px" }}>
                  
                  {/* Hero Settings */}
                  <div style={{ borderBottom: "1px solid var(--border)", paddingBottom: "20px" }}>
                    <h4 style={{ fontSize: "14px", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "15px", color: "var(--primary)", fontStyle: "italic" }}>Homepage Hero Section</h4>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "15px" }}>
                      <div>
                        <label style={{ display: "block", fontSize: "10px", textTransform: "uppercase", color: "var(--muted-foreground)", marginBottom: "5px", fontWeight: "700" }}>Hero Heading Title</label>
                        <input type="text" value={contentForm.heroTitle} onChange={(e) => setContentForm({ ...contentForm, heroTitle: e.target.value })} required style={{ width: "100%", padding: "10px", border: "1px solid var(--border)", borderRadius: "4px", fontSize: "13px", backgroundColor: "var(--background)", color: "var(--foreground)" }} />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "10px", textTransform: "uppercase", color: "var(--muted-foreground)", marginBottom: "5px", fontWeight: "700" }}>Hero Subtitle Tagline</label>
                        <input type="text" value={contentForm.heroSubtitle} onChange={(e) => setContentForm({ ...contentForm, heroSubtitle: e.target.value })} required style={{ width: "100%", padding: "10px", border: "1px solid var(--border)", borderRadius: "4px", fontSize: "13px", backgroundColor: "var(--background)", color: "var(--foreground)" }} />
                      </div>
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "10px", textTransform: "uppercase", color: "var(--muted-foreground)", marginBottom: "5px", fontWeight: "700" }}>Hero Description Pitch</label>
                      <textarea value={contentForm.heroDescription} onChange={(e) => setContentForm({ ...contentForm, heroDescription: e.target.value })} rows={2} required style={{ width: "100%", padding: "10px", border: "1px solid var(--border)", borderRadius: "4px", fontSize: "13px", resize: "vertical", backgroundColor: "var(--background)", color: "var(--foreground)" }} />
                    </div>
                  </div>

                  {/* Announcement Bar */}
                  <div style={{ borderBottom: "1px solid var(--border)", paddingBottom: "20px" }}>
                    <h4 style={{ fontSize: "14px", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "15px", color: "var(--primary)", fontStyle: "italic" }}>Announcement Ribbon Banner</h4>
                    <div>
                      <label style={{ display: "block", fontSize: "10px", textTransform: "uppercase", color: "var(--muted-foreground)", marginBottom: "5px", fontWeight: "700" }}>Banner Text</label>
                      <input type="text" value={contentForm.announcement} onChange={(e) => setContentForm({ ...contentForm, announcement: e.target.value })} required style={{ width: "100%", padding: "10px", border: "1px solid var(--border)", borderRadius: "4px", fontSize: "13px", backgroundColor: "var(--background)", color: "var(--foreground)" }} />
                    </div>
                  </div>

                  {/* About Content */}
                  <div style={{ borderBottom: "1px solid var(--border)", paddingBottom: "20px" }}>
                    <h4 style={{ fontSize: "14px", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "15px", color: "var(--primary)", fontStyle: "italic" }}>Our Story & Innovation Details</h4>
                    <div style={{ marginBottom: "15px" }}>
                      <label style={{ display: "block", fontSize: "10px", textTransform: "uppercase", color: "var(--muted-foreground)", marginBottom: "5px", fontWeight: "700" }}>Story Title Header</label>
                      <input type="text" value={contentForm.aboutTitle} onChange={(e) => setContentForm({ ...contentForm, aboutTitle: e.target.value })} required style={{ width: "100%", padding: "10px", border: "1px solid var(--border)", borderRadius: "4px", fontSize: "13px", backgroundColor: "var(--background)", color: "var(--foreground)" }} />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "10px", textTransform: "uppercase", color: "var(--muted-foreground)", marginBottom: "5px", fontWeight: "700" }}>Heritage Narrative Text</label>
                      <textarea value={contentForm.aboutText} onChange={(e) => setContentForm({ ...contentForm, aboutText: e.target.value })} rows={4} required style={{ width: "100%", padding: "10px", border: "1px solid var(--border)", borderRadius: "4px", fontSize: "13px", resize: "vertical", backgroundColor: "var(--background)", color: "var(--foreground)" }} />
                    </div>
                  </div>

                  {/* Contact Coordinates */}
                  <div>
                    <h4 style={{ fontSize: "14px", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "15px", color: "var(--primary)", fontStyle: "italic" }}>Showroom Support Contact Channels</h4>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "15px" }}>
                      <div>
                        <label style={{ display: "block", fontSize: "10px", textTransform: "uppercase", color: "var(--muted-foreground)", marginBottom: "5px", fontWeight: "700" }}>Support Hotline Phone</label>
                        <input type="text" value={contentForm.contactPhone} onChange={(e) => setContentForm({ ...contentForm, contactPhone: e.target.value })} required style={{ width: "100%", padding: "10px", border: "1px solid var(--border)", borderRadius: "4px", fontSize: "13px", backgroundColor: "var(--background)", color: "var(--foreground)" }} />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "10px", textTransform: "uppercase", color: "var(--muted-foreground)", marginBottom: "5px", fontWeight: "700" }}>Sales Support Email</label>
                        <input type="email" value={contentForm.contactEmail} onChange={(e) => setContentForm({ ...contentForm, contactEmail: e.target.value })} required style={{ width: "100%", padding: "10px", border: "1px solid var(--border)", borderRadius: "4px", fontSize: "13px", backgroundColor: "var(--background)", color: "var(--foreground)" }} />
                      </div>
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "10px", textTransform: "uppercase", color: "var(--muted-foreground)", marginBottom: "5px", fontWeight: "700" }}>Vault Base Address</label>
                      <input type="text" value={contentForm.contactAddress} onChange={(e) => setContentForm({ ...contentForm, contactAddress: e.target.value })} required style={{ width: "100%", padding: "10px", border: "1px solid var(--border)", borderRadius: "4px", fontSize: "13px", backgroundColor: "var(--background)", color: "var(--foreground)" }} />
                    </div>
                  </div>

                  <div style={{ marginTop: "10px" }}>
                    <button type="submit" className="btn" style={{ padding: "14px 40px", fontSize: "11px", letterSpacing: "2px" }}>
                      Deploy Content Updates
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* USER ACCOUNTS TAB */}
          {activeTab === "accounts" && (
            <div style={{ backgroundColor: "var(--card)", padding: "30px", border: "1px solid var(--border)", borderRadius: "8px" }}>
              <h3 style={{ fontSize: "20px", letterSpacing: "2.5px", textTransform: "uppercase", marginBottom: "30px", fontStyle: "italic" }}>Athlete Account Records</h3>
              <p style={{ fontSize: "13px", color: "var(--muted-foreground)", marginBottom: "20px", fontFamily: "var(--sans)" }}>Listed records of active registered member customer addresses in the vault database:</p>
              
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px", textAlign: "left" }}>
                  <thead>
                    <tr style={{ borderBottom: "1px solid var(--border)", color: "var(--muted-foreground)", textTransform: "uppercase" }}>
                      <th style={{ padding: "10px" }}>Athlete Name</th>
                      <th style={{ padding: "10px" }}>Email</th>
                      <th style={{ padding: "10px" }}>Phone</th>
                      <th style={{ padding: "10px" }}>Total Orders</th>
                      <th style={{ padding: "10px" }}>Total Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: "1px solid var(--border)", color: "var(--muted-foreground)" }}>
                      <td style={{ padding: "12px 10px", fontWeight: "700", color: "var(--foreground)" }}>Gurpreet Singh</td>
                      <td style={{ padding: "12px 10px" }}>gurpreet@eliteathlete.com</td>
                      <td style={{ padding: "12px 10px" }}>+1 212 555 9812</td>
                      <td style={{ padding: "12px 10px", fontWeight: "700", color: "var(--foreground)" }}>1 order</td>
                      <td style={{ padding: "12px 10px", fontWeight: "700", color: "var(--foreground)" }}>₹19,437.84</td>
                    </tr>
                    <tr style={{ borderBottom: "1px solid var(--border)", color: "var(--muted-foreground)" }}>
                      <td style={{ padding: "12px 10px", fontWeight: "700", color: "var(--foreground)" }}>Ramesh Kumar</td>
                      <td style={{ padding: "12px 10px" }}>ramesh@gmail.com</td>
                      <td style={{ padding: "12px 10px" }}>+91 98123 45678</td>
                      <td style={{ padding: "12px 10px", fontWeight: "700", color: "var(--foreground)" }}>1 order</td>
                      <td style={{ padding: "12px 10px", fontWeight: "700", color: "var(--foreground)" }}>₹9,718.92</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
          
        </main>
      </div>
      <Footer />
    </>
  )
}
