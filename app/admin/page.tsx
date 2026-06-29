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
  BarChart, 
  Bar,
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
    name: "", price: 0, sku: "", category: "Tractor Radiators", stock: 10,
    description: "", image: "", material: "Copper-Brass", fitment: "Tractor" as const,
    modelFit: "", rows: 3, dimensions: "", weight: "", warranty: "12 Months", featured: false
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
  const totalInquiriesCount = inquiries.length
  const pendingInquiriesCount = inquiries.filter(i => i.status === "Pending").length

  // Recharts Chart Data Calculations
  // Daily Sales over the past week (mocking dates based on orders)
  const salesChartData = [
    { name: "Mon", Sales: 345.6 },
    { name: "Tue", Sales: 0 },
    { name: "Wed", Sales: 0 },
    { name: "Thu", Sales: 345.6 },
    { name: "Fri", Sales: 0 },
    { name: "Sat", Sales: 777.6 },
    { name: "Sun", Sales: totalSales - 1123.2 > 0 ? totalSales - 1123.2 : 302.4 } // fallback/sync
  ]

  // Category breakdown for Pie Chart
  const pieData = categories.map((cat, idx) => {
    const count = products.filter(p => p.category === cat.name).length
    return { name: cat.name, value: count || 1 }
  })
  const COLORS = ["#d4af37", "#1a1a1a", "#777", "#ccc"]

  // --- Handlers ---
  // Product Submit
  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!prodForm.name || !prodForm.sku || prodForm.price <= 0) {
      toast.error("Please fill in required fields (Name, SKU, Price).")
      return
    }

    if (editingProduct) {
      updateProduct(editingProduct.id, prodForm)
      toast.success("Radiator product updated successfully.")
      setEditingProduct(null)
    } else {
      addProduct(prodForm)
      toast.success("New radiator product added to showroom.")
      setIsAddingProduct(false)
    }
    // reset
    setProdForm({
      name: "", price: 0, sku: "", category: categories[0]?.name || "Tractor Radiators", stock: 10,
      description: "", image: "", material: "Copper-Brass", fitment: "Tractor" as const,
      modelFit: "", rows: 3, dimensions: "", weight: "", warranty: "12 Months", featured: false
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
      toast.success("New product category registered.")
      setIsAddingCategory(false)
    }
    setCatForm({ name: "", description: "" })
  }

  // Update Order Status Submit
  const handleUpdateOrder = (orderId: string) => {
    if (!orderId) return
    updateOrderStatus(orderId, newOrderStatus, newOrderTrackingNote || undefined)
    toast.success(`Order ${orderId} updated to: ${newOrderStatus}`)
    setSelectedOrder(null)
    setNewOrderTrackingNote("")
  }

  // Resolve Inquiry Submit
  const handleResolveInquiry = (inquiryId: string) => {
    if (!inquiryId) return
    resolveInquiry(inquiryId, inquiryNotes)
    toast.success("Customer message marked as resolved.")
    setSelectedInquiry(null)
    setInquiryNotes("")
  }

  // Save Website Content
  const handleSaveContent = (e: React.FormEvent) => {
    e.preventDefault()
    updateWebsiteContent(contentForm)
    toast.success("Showroom homepage content updated successfully!")
  }

  if (!isLoaded) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", fontFamily: "var(--sans)", color: "#777" }}>
        Loading Admin Operations Console...
      </div>
    )
  }

  return (
    <>
      <Header />
      <div style={{ display: "flex", minHeight: "80vh", fontFamily: "var(--sans)" }}>
        {/* Admin Left Sidebar Navigation */}
        <aside style={{
          width: "250px",
          backgroundColor: "var(--black)",
          color: "var(--white)",
          padding: "30px 0",
          display: "flex",
          flexDirection: "column",
          gap: "8px"
        }}>
          <div style={{ padding: "0 20px 20px", borderBottom: "1px solid #333", marginBottom: "20px" }}>
            <h2 style={{ fontFamily: "var(--serif)", fontSize: "14px", letterSpacing: "2.5px", color: "#cf9b1a" }}>CONTROL PANEL</h2>
            <p style={{ fontSize: "10px", color: "#777", textTransform: "uppercase", letterSpacing: "1px", marginTop: "5px" }}>Babji Solder Workshop</p>
          </div>
          
          {(Object.keys({
            dashboard: "Dashboard Statistics",
            products: "Products (CRUD)",
            categories: "Categories (CRUD)",
            orders: "Orders & Payments",
            inventory: "Inventory Manager",
            inquiries: `Customer Inquiries (${pendingInquiriesCount})`,
            content: "Website Content Editor",
            accounts: "User Accounts"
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
                background: activeTab === tab ? "rgba(255,255,255,0.08)" : "none",
                border: "none",
                borderLeft: activeTab === tab ? "4px solid #cf9b1a" : "4px solid transparent",
                padding: "12px 20px",
                color: activeTab === tab ? "#cf9b1a" : "#ccc",
                textAlign: "left",
                cursor: "pointer",
                fontSize: "12px",
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                transition: "all 0.3s",
                fontWeight: activeTab === tab ? "600" : "normal"
              }}
            >
              {tab === "dashboard" && "Dashboard Statistics"}
              {tab === "products" && "Products (CRUD)"}
              {tab === "categories" && "Categories (CRUD)"}
              {tab === "orders" && "Orders & Payments"}
              {tab === "inventory" && "Inventory Manager"}
              {tab === "inquiries" && `Customer Inquiries (${pendingInquiriesCount})`}
              {tab === "content" && "Website Content"}
              {tab === "accounts" && "User Accounts"}
            </button>
          ))}
        </aside>

        {/* Admin Tab Content Area */}
        <main style={{ flex: 1, padding: "40px", backgroundColor: "#fafafa" }}>
          
          {/* DASHBOARD TAB */}
          {activeTab === "dashboard" && (
            <div>
              <h3 style={{ fontFamily: "var(--serif)", fontSize: "20px", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "30px" }}>Dashboard Summary</h3>
              
              {/* Stats Widgets */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px", marginBottom: "40px" }}>
                <div style={{ backgroundColor: "var(--white)", border: "1px solid #eee", padding: "25px", boxShadow: "0 4px 6px rgba(0,0,0,0.02)" }}>
                  <span style={{ fontSize: "10px", color: "#888", textTransform: "uppercase", letterSpacing: "1px" }}>Total Verified Revenue</span>
                  <h4 style={{ fontSize: "24px", fontWeight: "600", color: "var(--black)", marginTop: "8px" }}>${totalSales.toLocaleString()}</h4>
                </div>
                <div style={{ backgroundColor: "var(--white)", border: "1px solid #eee", padding: "25px", boxShadow: "0 4px 6px rgba(0,0,0,0.02)" }}>
                  <span style={{ fontSize: "10px", color: "#888", textTransform: "uppercase", letterSpacing: "1px" }}>Registered Bookings</span>
                  <h4 style={{ fontSize: "24px", fontWeight: "600", color: "var(--black)", marginTop: "8px" }}>{totalOrdersCount}</h4>
                </div>
                <div style={{ backgroundColor: "var(--white)", border: "1px solid #eee", padding: "25px", boxShadow: "0 4px 6px rgba(0,0,0,0.02)" }}>
                  <span style={{ fontSize: "10px", color: "#888", textTransform: "uppercase", letterSpacing: "1px" }}>Active Customers</span>
                  <h4 style={{ fontSize: "24px", fontWeight: "600", color: "var(--black)", marginTop: "8px" }}>{uniqueCustomers}</h4>
                </div>
                <div style={{ backgroundColor: "var(--white)", border: "1px solid #eee", padding: "25px", boxShadow: "0 4px 6px rgba(0,0,0,0.02)", borderLeft: lowStockProducts.length > 0 ? "3px solid red" : "1px solid #eee" }}>
                  <span style={{ fontSize: "10px", color: lowStockProducts.length > 0 ? "red" : "#888", textTransform: "uppercase", letterSpacing: "1px", fontWeight: lowStockProducts.length > 0 ? "600" : "normal" }}>Low Stock Assemblies</span>
                  <h4 style={{ fontSize: "24px", fontWeight: "600", color: lowStockProducts.length > 0 ? "red" : "var(--black)", marginTop: "8px" }}>{lowStockProducts.length}</h4>
                </div>
              </div>

              {/* Charts grid */}
              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "30px", marginBottom: "40px", flexWrap: "wrap" }}>
                {/* Sales Chart */}
                <div style={{ backgroundColor: "var(--white)", padding: "30px", border: "1px solid #eee" }}>
                  <h4 style={{ fontFamily: "var(--serif)", fontSize: "14px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "20px" }}>Weekly Sales Revenue Trend ($)</h4>
                  <div style={{ width: "100%", height: "250px" }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={salesChartData}>
                        <defs>
                          <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#d4af37" stopOpacity={0.4}/>
                            <stop offset="95%" stopColor="#d4af37" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <XAxis dataKey="name" stroke="#888" fontSize={11} />
                        <YAxis stroke="#888" fontSize={11} />
                        <Tooltip />
                        <Area type="monotone" dataKey="Sales" stroke="#d4af37" fillOpacity={1} fill="url(#colorSales)" strokeWidth={2} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Categories share */}
                <div style={{ backgroundColor: "var(--white)", padding: "30px", border: "1px solid #eee" }}>
                  <h4 style={{ fontFamily: "var(--serif)", fontSize: "14px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "20px" }}>Catalog Distribution</h4>
                  <div style={{ width: "100%", height: "200px" }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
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
                        <div style={{ width: "12px", height: "12px", backgroundColor: COLORS[idx % COLORS.length] }} />
                        <span>{cat.name} ({cat.value} items)</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent Orders Timeline */}
              <div style={{ backgroundColor: "var(--white)", padding: "30px", border: "1px solid #eee" }}>
                <h4 style={{ fontFamily: "var(--serif)", fontSize: "14px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "20px" }}>Recent Registered Orders</h4>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px", textAlign: "left" }}>
                    <thead>
                      <tr style={{ borderBottom: "1px solid #eee", color: "#888", textTransform: "uppercase" }}>
                        <th style={{ padding: "10px" }}>Order ID</th>
                        <th style={{ padding: "10px" }}>Customer Name</th>
                        <th style={{ padding: "10px" }}>Vehicle Model</th>
                        <th style={{ padding: "10px" }}>Order Total</th>
                        <th style={{ padding: "10px" }}>Assembly Status</th>
                        <th style={{ padding: "10px" }}>Payment Ref</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.slice(0, 5).map(o => (
                        <tr key={o.id} style={{ borderBottom: "1px solid #f9f9f9" }}>
                          <td style={{ padding: "12px 10px", fontWeight: "600" }}>{o.id}</td>
                          <td style={{ padding: "12px 10px" }}>{o.customerName}</td>
                          <td style={{ padding: "12px 10px" }}>{o.vehicleModel}</td>
                          <td style={{ padding: "12px 10px" }}>${o.total.toLocaleString()}</td>
                          <td style={{ padding: "12px 10px" }}>
                            <span style={{
                              backgroundColor: o.status === "Delivered" ? "#e6ffe6" : o.status === "Shipped" ? "#e6f2ff" : "#fff2e6",
                              color: o.status === "Delivered" ? "green" : o.status === "Shipped" ? "blue" : "orange",
                              padding: "2px 8px",
                              fontSize: "10px",
                              textTransform: "uppercase"
                            }}>
                              {o.status}
                            </span>
                          </td>
                          <td style={{ padding: "12px 10px", color: "#777" }}>{o.paymentReference}</td>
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
                <h3 style={{ fontFamily: "var(--serif)", fontSize: "20px", letterSpacing: "2px", textTransform: "uppercase" }}>Radiator Products Inventory (CRUD)</h3>
                {!isAddingProduct && !editingProduct && (
                  <button 
                    onClick={() => {
                      setIsAddingProduct(true)
                      setEditingProduct(null)
                    }} 
                    className="btn" 
                    style={{ padding: "10px 20px", fontSize: "11px" }}
                  >
                    + Add New Radiator
                  </button>
                )}
              </div>

              {/* Form for Add/Edit */}
              {(isAddingProduct || editingProduct) && (
                <div style={{ backgroundColor: "var(--white)", border: "1px solid #eee", padding: "35px", marginBottom: "40px" }}>
                  <h4 style={{ fontFamily: "var(--serif)", fontSize: "16px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "25px" }}>
                    {editingProduct ? `Edit Product: ${editingProduct.sku}` : "Register New Cooling Assembly"}
                  </h4>
                  <form onSubmit={handleProductSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#777", marginBottom: "5px" }}>Product Name *</label>
                        <input type="text" value={prodForm.name} onChange={(e) => setProdForm({ ...prodForm, name: e.target.value })} required style={{ width: "100%", padding: "8px", border: "1px solid #ddd", fontSize: "13px" }} />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#777", marginBottom: "5px" }}>SKU Code *</label>
                        <input type="text" value={prodForm.sku} onChange={(e) => setProdForm({ ...prodForm, sku: e.target.value })} required style={{ width: "100%", padding: "8px", border: "1px solid #ddd", fontSize: "13px" }} />
                      </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px" }}>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#777", marginBottom: "5px" }}>Price ($) *</label>
                        <input type="number" value={prodForm.price} onChange={(e) => setProdForm({ ...prodForm, price: parseFloat(e.target.value) || 0 })} required min={1} style={{ width: "100%", padding: "8px", border: "1px solid #ddd", fontSize: "13px" }} />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#777", marginBottom: "5px" }}>Solder Floor Stock *</label>
                        <input type="number" value={prodForm.stock} onChange={(e) => setProdForm({ ...prodForm, stock: parseInt(e.target.value) || 0 })} required min={0} style={{ width: "100%", padding: "8px", border: "1px solid #ddd", fontSize: "13px" }} />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#777", marginBottom: "5px" }}>Category</label>
                        <select value={prodForm.category} onChange={(e) => setProdForm({ ...prodForm, category: e.target.value })} style={{ width: "100%", padding: "8px", border: "1px solid #ddd", fontSize: "13px", backgroundColor: "#fff" }}>
                          {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                        </select>
                      </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px" }}>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#777", marginBottom: "5px" }}>Fitment Class</label>
                        <select value={prodForm.fitment} onChange={(e) => setProdForm({ ...prodForm, fitment: e.target.value as any })} style={{ width: "100%", padding: "8px", border: "1px solid #ddd", fontSize: "13px", backgroundColor: "#fff" }}>
                          <option value="Tractor">Tractor Fitting</option>
                          <option value="Truck">Truck Fitting</option>
                          <option value="Other">Other Parts</option>
                        </select>
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#777", marginBottom: "5px" }}>Core Material</label>
                        <input type="text" value={prodForm.material} onChange={(e) => setProdForm({ ...prodForm, material: e.target.value })} placeholder="e.g. Copper-Brass" style={{ width: "100%", padding: "8px", border: "1px solid #ddd", fontSize: "13px" }} />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#777", marginBottom: "5px" }}>Tube Rows Count</label>
                        <input type="number" value={prodForm.rows} onChange={(e) => setProdForm({ ...prodForm, rows: parseInt(e.target.value) || 0 })} min={0} style={{ width: "100%", padding: "8px", border: "1px solid #ddd", fontSize: "13px" }} />
                      </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px" }}>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#777", marginBottom: "5px" }}>Core Dimensions</label>
                        <input type="text" value={prodForm.dimensions} onChange={(e) => setProdForm({ ...prodForm, dimensions: e.target.value })} placeholder="e.g. 450 x 420 x 48 mm" style={{ width: "100%", padding: "8px", border: "1px solid #ddd", fontSize: "13px" }} />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#777", marginBottom: "5px" }}>Dry Weight</label>
                        <input type="text" value={prodForm.weight} onChange={(e) => setProdForm({ ...prodForm, weight: e.target.value })} placeholder="e.g. 8.2 kg" style={{ width: "100%", padding: "8px", border: "1px solid #ddd", fontSize: "13px" }} />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#777", marginBottom: "5px" }}>Warranty Term</label>
                        <input type="text" value={prodForm.warranty} onChange={(e) => setProdForm({ ...prodForm, warranty: e.target.value })} placeholder="e.g. 12 Months" style={{ width: "100%", padding: "8px", border: "1px solid #ddd", fontSize: "13px" }} />
                      </div>
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#777", marginBottom: "5px" }}>Exact Engine Fitment Models</label>
                      <input type="text" value={prodForm.modelFit} onChange={(e) => setProdForm({ ...prodForm, modelFit: e.target.value })} placeholder="e.g. Mahindra 575 DI, 585 DI, 575 XP" style={{ width: "100%", padding: "8px", border: "1px solid #ddd", fontSize: "13px" }} />
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#777", marginBottom: "5px" }}>Image Link URL</label>
                      <input type="text" value={prodForm.image} onChange={(e) => setProdForm({ ...prodForm, image: e.target.value })} placeholder="Copy an unsplash link or file path" style={{ width: "100%", padding: "8px", border: "1px solid #ddd", fontSize: "13px" }} />
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#777", marginBottom: "5px" }}>Specification Description</label>
                      <textarea value={prodForm.description} onChange={(e) => setProdForm({ ...prodForm, description: e.target.value })} rows={4} style={{ width: "100%", padding: "8px", border: "1px solid #ddd", fontSize: "13px", resize: "vertical" }} />
                    </div>

                    <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                      <input type="checkbox" checked={prodForm.featured} id="featured" onChange={(e) => setProdForm({ ...prodForm, featured: e.target.checked })} />
                      <label htmlFor="featured" style={{ fontSize: "12px", fontFamily: "var(--sans)" }}>Display in Signature/Featured Series on Homepage</label>
                    </div>

                    <div style={{ display: "flex", gap: "15px", marginTop: "10px" }}>
                      <button type="submit" className="btn" style={{ padding: "12px 30px", fontSize: "11px" }}>
                        {editingProduct ? "Save Assembly Changes" : "Register Radiator"}
                      </button>
                      <button 
                        type="button" 
                        onClick={() => {
                          setIsAddingProduct(false)
                          setEditingProduct(null)
                          setProdForm({
                            name: "", price: 0, sku: "", category: "Tractor Radiators", stock: 10,
                            description: "", image: "", material: "Copper-Brass", fitment: "Tractor" as const,
                            modelFit: "", rows: 3, dimensions: "", weight: "", warranty: "12 Months", featured: false
                          })
                        }}
                        style={{
                          background: "none", border: "1px solid #999", padding: "12px 30px", fontSize: "11px", cursor: "pointer", fontFamily: "var(--sans)", textTransform: "uppercase", letterSpacing: "1px"
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Products Table list */}
              <div style={{ backgroundColor: "var(--white)", border: "1px solid #eee", padding: "20px" }}>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px", textAlign: "left" }}>
                    <thead>
                      <tr style={{ borderBottom: "1px solid #eee", color: "#888", textTransform: "uppercase" }}>
                        <th style={{ padding: "10px" }}>Image</th>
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
                        <tr key={p.id} style={{ borderBottom: "1px solid #f9f9f9" }}>
                          <td style={{ padding: "10px" }}>
                            <img src={p.image} alt={p.name} style={{ width: "40px", height: "45px", objectFit: "cover", border: "1px solid #ddd" }} />
                          </td>
                          <td style={{ padding: "10px" }}>
                            <div style={{ fontWeight: "600" }}>{p.name}</div>
                            <div style={{ color: "#777", fontSize: "10px", marginTop: "2px" }}>{p.sku}</div>
                          </td>
                          <td style={{ padding: "10px" }}>{p.category}</td>
                          <td style={{ padding: "10px" }}>${p.price.toLocaleString()}</td>
                          <td style={{ padding: "10px" }}>
                            <span style={{ color: p.stock <= 5 ? "red" : "inherit", fontWeight: p.stock <= 5 ? "600" : "normal" }}>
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
                              style={{ background: "none", border: "none", color: "blue", cursor: "pointer", marginRight: "12px", textDecoration: "underline", fontSize: "11px" }}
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

          {/* CATEGORIES TAB (CRUD) */}
          {activeTab === "categories" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
                <h3 style={{ fontFamily: "var(--serif)", fontSize: "20px", letterSpacing: "2px", textTransform: "uppercase" }}>Product Categories (CRUD)</h3>
                {!isAddingCategory && !editingCategory && (
                  <button 
                    onClick={() => {
                      setIsAddingCategory(true)
                      setEditingCategory(null)
                    }} 
                    className="btn" 
                    style={{ padding: "10px 20px", fontSize: "11px" }}
                  >
                    + Add Category
                  </button>
                )}
              </div>

              {/* Form Add/Edit */}
              {(isAddingCategory || editingCategory) && (
                <div style={{ backgroundColor: "var(--white)", border: "1px solid #eee", padding: "35px", marginBottom: "40px" }}>
                  <h4 style={{ fontFamily: "var(--serif)", fontSize: "16px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "25px" }}>
                    {editingCategory ? `Edit Category: ${editingCategory.name}` : "Create Catalog Category"}
                  </h4>
                  <form onSubmit={handleCategorySubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#777", marginBottom: "5px" }}>Category Name *</label>
                      <input type="text" value={catForm.name} onChange={(e) => setCatForm({ ...catForm, name: e.target.value })} required style={{ width: "100%", padding: "8px", border: "1px solid #ddd", fontSize: "13px" }} />
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#777", marginBottom: "5px" }}>Brief Description</label>
                      <textarea value={catForm.description} onChange={(e) => setCatForm({ ...catForm, description: e.target.value })} rows={3} style={{ width: "100%", padding: "8px", border: "1px solid #ddd", fontSize: "13px", resize: "vertical" }} />
                    </div>

                    <div style={{ display: "flex", gap: "15px" }}>
                      <button type="submit" className="btn" style={{ padding: "12px 30px", fontSize: "11px" }}>
                        {editingCategory ? "Update Category" : "Register Category"}
                      </button>
                      <button 
                        type="button" 
                        onClick={() => {
                          setIsAddingCategory(false)
                          setEditingCategory(null)
                          setCatForm({ name: "", description: "" })
                        }}
                        style={{
                          background: "none", border: "1px solid #999", padding: "12px 30px", fontSize: "11px", cursor: "pointer", fontFamily: "var(--sans)", textTransform: "uppercase"
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Categories Table list */}
              <div style={{ backgroundColor: "var(--white)", border: "1px solid #eee", padding: "20px" }}>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px", textAlign: "left" }}>
                    <thead>
                      <tr style={{ borderBottom: "1px solid #eee", color: "#888", textTransform: "uppercase" }}>
                        <th style={{ padding: "10px" }}>Category Name</th>
                        <th style={{ padding: "10px" }}>Description</th>
                        <th style={{ padding: "10px", textAlign: "right" }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {categories.map(c => (
                        <tr key={c.id} style={{ borderBottom: "1px solid #f9f9f9" }}>
                          <td style={{ padding: "15px 10px", fontWeight: "600" }}>{c.name}</td>
                          <td style={{ padding: "15px 10px", color: "#555" }}>{c.description}</td>
                          <td style={{ padding: "15px 10px", textAlign: "right" }}>
                            <button 
                              onClick={() => {
                                setEditingCategory(c)
                                setCatForm({ name: c.name, description: c.description })
                                setIsAddingCategory(false)
                              }}
                              style={{ background: "none", border: "none", color: "blue", cursor: "pointer", marginRight: "12px", textDecoration: "underline", fontSize: "11px" }}
                            >
                              Edit
                            </button>
                            <button 
                              onClick={() => {
                                if (confirm(`Are you sure you want to delete category "${c.name}"?`)) {
                                  deleteCategory(c.id)
                                  toast.success("Category deleted.")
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

          {/* ORDERS & PAYMENTS TAB */}
          {activeTab === "orders" && (
            <div>
              <h3 style={{ fontFamily: "var(--serif)", fontSize: "20px", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "30px" }}>Orders Ledger & Solder Statuses</h3>
              
              {/* Order Status Edit Detail Card */}
              {selectedOrder && (
                <div style={{ backgroundColor: "var(--white)", border: "1px solid #eee", padding: "35px", marginBottom: "40px" }}>
                  <h4 style={{ fontFamily: "var(--serif)", fontSize: "16px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "20px" }}>
                    Manage Order: {selectedOrder.id}
                  </h4>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "30px", fontSize: "12px", fontFamily: "var(--sans)", color: "#555", marginBottom: "25px" }}>
                    <div>
                      <p style={{ marginBottom: "5px" }}><strong>Customer:</strong> {selectedOrder.customerName} ({selectedOrder.customerEmail})</p>
                      <p style={{ marginBottom: "5px" }}><strong>Phone:</strong> {selectedOrder.customerPhone}</p>
                      <p style={{ marginBottom: "5px" }}><strong>Fitment Vehicle:</strong> {selectedOrder.vehicleModel}</p>
                      <p><strong>Deliver To:</strong> {selectedOrder.customerAddress}</p>
                    </div>
                    <div>
                      <p style={{ marginBottom: "5px" }}><strong>Payment Total:</strong> ${selectedOrder.total.toLocaleString()} ({selectedOrder.paymentStatus})</p>
                      <p style={{ marginBottom: "5px" }}><strong>Payment Reference:</strong> {selectedOrder.paymentReference} ({selectedOrder.paymentMethod})</p>
                      <p><strong>Active Status:</strong> <strong style={{ color: "#cf9b1a" }}>{selectedOrder.status}</strong></p>
                    </div>
                  </div>

                  <div style={{ borderTop: "1px solid #eee", paddingTop: "20px", display: "flex", gap: "25px", flexWrap: "wrap", alignItems: "flex-end" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#777", marginBottom: "8px" }}>Update status</label>
                      <select 
                        value={newOrderStatus} 
                        onChange={(e) => setNewOrderStatus(e.target.value as any)} 
                        style={{ padding: "8px", border: "1px solid #ddd", fontSize: "12px", width: "150px", backgroundColor: "#fff" }}
                      >
                        <option value="Placed">Placed</option>
                        <option value="Assembly">Assembly Floor</option>
                        <option value="Testing">Quality Testing</option>
                        <option value="Shipped">Shipped / Transit</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </div>

                    <div style={{ flex: 1, minWidth: "250px" }}>
                      <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#777", marginBottom: "8px" }}>Tracking Log Update Note (optional)</label>
                      <input 
                        type="text" 
                        value={newOrderTrackingNote} 
                        onChange={(e) => setNewOrderTrackingNote(e.target.value)} 
                        placeholder="e.g., Core pressure test passed at 38 PSI." 
                        style={{ width: "100%", padding: "8px", border: "1px solid #ddd", fontSize: "12px" }}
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
                        style={{ background: "none", border: "1px solid #ccc", padding: "10px 20px", fontSize: "11px", cursor: "pointer", fontFamily: "var(--sans)" }}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Orders Table */}
              <div style={{ backgroundColor: "var(--white)", border: "1px solid #eee", padding: "20px" }}>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px", textAlign: "left" }}>
                    <thead>
                      <tr style={{ borderBottom: "1px solid #eee", color: "#888", textTransform: "uppercase" }}>
                        <th style={{ padding: "10px" }}>Order ID</th>
                        <th style={{ padding: "10px" }}>Customer / Date</th>
                        <th style={{ padding: "10px" }}>Vehicle Model</th>
                        <th style={{ padding: "10px" }}>Subtotal</th>
                        <th style={{ padding: "10px" }}>Total Paid</th>
                        <th style={{ padding: "10px" }}>Status</th>
                        <th style={{ padding: "10px" }}>Payment details</th>
                        <th style={{ padding: "10px", textAlign: "right" }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map(o => (
                        <tr key={o.id} style={{ borderBottom: "1px solid #f9f9f9" }}>
                          <td style={{ padding: "15px 10px", fontWeight: "600" }}>{o.id}</td>
                          <td style={{ padding: "15px 10px" }}>
                            <div>{o.customerName}</div>
                            <div style={{ fontSize: "10px", color: "#888", marginTop: "2px" }}>{new Date(o.createdAt).toLocaleDateString()}</div>
                          </td>
                          <td style={{ padding: "15px 10px" }}>{o.vehicleModel}</td>
                          <td style={{ padding: "15px 10px" }}>${o.subtotal.toLocaleString()}</td>
                          <td style={{ padding: "15px 10px", fontWeight: "600" }}>${o.total.toLocaleString()}</td>
                          <td style={{ padding: "15px 10px" }}>
                            <span style={{
                              backgroundColor: o.status === "Delivered" ? "#e6ffe6" : o.status === "Shipped" ? "#e6f2ff" : "#fff2e6",
                              color: o.status === "Delivered" ? "green" : o.status === "Shipped" ? "blue" : "orange",
                              padding: "2px 8px",
                              fontSize: "10px",
                              textTransform: "uppercase"
                            }}>
                              {o.status}
                            </span>
                          </td>
                          <td style={{ padding: "15px 10px" }}>
                            <div style={{ fontWeight: "500" }}>{o.paymentReference}</div>
                            <div style={{ fontSize: "10px", color: "#888", marginTop: "2px" }}>{o.paymentMethod}</div>
                          </td>
                          <td style={{ padding: "15px 10px", textAlign: "right" }}>
                            <button 
                              onClick={() => {
                                setSelectedOrder(o)
                                setNewOrderStatus(o.status)
                                setNewOrderTrackingNote("")
                              }}
                              style={{ background: "none", border: "none", color: "blue", cursor: "pointer", textDecoration: "underline", fontSize: "11px" }}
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

          {/* INVENTORY TAB */}
          {activeTab === "inventory" && (
            <div>
              <h3 style={{ fontFamily: "var(--serif)", fontSize: "20px", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "30px" }}>Inventory & Stock Controls</h3>
              
              <div style={{ backgroundColor: "var(--white)", border: "1px solid #eee", padding: "20px" }}>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px", textAlign: "left" }}>
                    <thead>
                      <tr style={{ borderBottom: "1px solid #eee", color: "#888", textTransform: "uppercase" }}>
                        <th style={{ padding: "10px" }}>SKU Code</th>
                        <th style={{ padding: "10px" }}>Radiator Assembly Description</th>
                        <th style={{ padding: "10px" }}>Category</th>
                        <th style={{ padding: "10px" }}>Unit Price</th>
                        <th style={{ padding: "10px", textAlign: "center" }}>Stock Level</th>
                        <th style={{ padding: "10px", textAlign: "right", width: "200px" }}>Adjust Inventory</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map(p => (
                        <tr key={p.id} style={{ borderBottom: "1px solid #f9f9f9" }}>
                          <td style={{ padding: "12px 10px", fontWeight: "600" }}>{p.sku}</td>
                          <td style={{ padding: "12px 10px" }}>{p.name}</td>
                          <td style={{ padding: "12px 10px" }}>{p.category}</td>
                          <td style={{ padding: "12px 10px" }}>${p.price.toLocaleString()}</td>
                          <td style={{ padding: "12px 10px", textAlign: "center" }}>
                            {p.stock <= 5 ? (
                              <span style={{ color: "red", backgroundColor: "#fff0f0", padding: "4px 8px", fontWeight: "600", fontSize: "11px", display: "inline-block" }}>
                                {p.stock} (LOW STOCK)
                              </span>
                            ) : (
                              <span style={{ color: "green", fontWeight: "600" }}>{p.stock} pcs</span>
                            )}
                          </td>
                          <td style={{ padding: "12px 10px", textAlign: "right" }}>
                            <div style={{ display: "flex", gap: "5px", justifyContent: "flex-end" }}>
                              <button 
                                onClick={() => {
                                  updateProduct(p.id, { stock: Math.max(0, p.stock - 1) })
                                  toast.info(`Stock decreased for SKU: ${p.sku}`)
                                }}
                                style={{ padding: "4px 10px", border: "1px solid #ccc", background: "#f9f9f9", cursor: "pointer", fontSize: "11px" }}
                              >
                                -1
                              </button>
                              <button 
                                onClick={() => {
                                  updateProduct(p.id, { stock: p.stock + 5 })
                                  toast.success(`Added 5 units to SKU: ${p.sku}`)
                                }}
                                style={{ padding: "4px 10px", border: "1px solid #ccc", background: "#e6ffe6", cursor: "pointer", fontSize: "11px" }}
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

          {/* CONTACT INQUIRIES TAB */}
          {activeTab === "inquiries" && (
            <div>
              <h3 style={{ fontFamily: "var(--serif)", fontSize: "20px", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "30px" }}>Contact inquiries & Custom Requests</h3>

              {selectedInquiry && (
                <div style={{ backgroundColor: "var(--white)", border: "1px solid #eee", padding: "35px", marginBottom: "40px" }}>
                  <h4 style={{ fontFamily: "var(--serif)", fontSize: "16px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "15px" }}>
                    Inquiry Detail: {selectedInquiry.id}
                  </h4>
                  <div style={{ fontSize: "13px", fontFamily: "var(--sans)", color: "#555", borderBottom: "1px solid #eee", paddingBottom: "20px", marginBottom: "25px" }}>
                    <p style={{ marginBottom: "8px" }}><strong>Customer Name:</strong> {selectedInquiry.name}</p>
                    <p style={{ marginBottom: "8px" }}><strong>Email Address:</strong> {selectedInquiry.email} | <strong>Phone:</strong> {selectedInquiry.phone}</p>
                    <p style={{ marginBottom: "8px" }}><strong>Subject:</strong> {selectedInquiry.subject}</p>
                    <p style={{ marginTop: "15px", backgroundColor: "#f9f9f9", padding: "15px", fontStyle: "italic", borderLeft: "2px solid #ccc", color: "#333", lineHeight: "1.6" }}>
                      &quot;{selectedInquiry.message}&quot;
                    </p>
                  </div>

                  <form onSubmit={(e) => { e.preventDefault(); handleResolveInquiry(selectedInquiry.id); }} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#777", marginBottom: "8px" }}>Add Resolution / Correspondence Logs</label>
                      <textarea 
                        value={inquiryNotes} 
                        onChange={(e) => setInquiryNotes(e.target.value)} 
                        rows={3} 
                        placeholder="e.g., Contacted customer and provided core diagram blueprint..." 
                        required 
                        style={{ width: "100%", padding: "8px", border: "1px solid #ddd", fontSize: "12px", resize: "vertical" }}
                      />
                    </div>

                    <div style={{ display: "flex", gap: "10px" }}>
                      <button type="submit" className="btn" style={{ padding: "10px 20px", fontSize: "11px" }}>
                        Mark Resolved
                      </button>
                      <button 
                        type="button" 
                        onClick={() => setSelectedInquiry(null)} 
                        style={{ background: "none", border: "1px solid #ccc", padding: "10px 20px", fontSize: "11px", cursor: "pointer", fontFamily: "var(--sans)" }}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              )}

              <div style={{ backgroundColor: "var(--white)", border: "1px solid #eee", padding: "20px" }}>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px", textAlign: "left" }}>
                    <thead>
                      <tr style={{ borderBottom: "1px solid #eee", color: "#888", textTransform: "uppercase" }}>
                        <th style={{ padding: "10px" }}>Inquiry ID</th>
                        <th style={{ padding: "10px" }}>Customer / Date</th>
                        <th style={{ padding: "10px" }}>Subject / Summary</th>
                        <th style={{ padding: "10px" }}>Status</th>
                        <th style={{ padding: "10px" }}>Resolution Note</th>
                        <th style={{ padding: "10px", textAlign: "right" }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {inquiries.map(i => (
                        <tr key={i.id} style={{ borderBottom: "1px solid #f9f9f9" }}>
                          <td style={{ padding: "15px 10px", fontWeight: "600" }}>{i.id}</td>
                          <td style={{ padding: "15px 10px" }}>
                            <div>{i.name}</div>
                            <div style={{ fontSize: "10px", color: "#888", marginTop: "2px" }}>{new Date(i.createdAt).toLocaleDateString()}</div>
                          </td>
                          <td style={{ padding: "15px 10px" }}>
                            <div style={{ fontWeight: "600" }}>{i.subject}</div>
                            <div style={{ fontSize: "11px", color: "#666", marginTop: "3px", maxWidth: "250px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                              {i.message}
                            </div>
                          </td>
                          <td style={{ padding: "15px 10px" }}>
                            <span style={{
                              backgroundColor: i.status === "Resolved" ? "#e6ffe6" : "#fff2e6",
                              color: i.status === "Resolved" ? "green" : "orange",
                              padding: "2px 8px",
                              fontSize: "10px",
                              textTransform: "uppercase"
                            }}>
                              {i.status}
                            </span>
                          </td>
                          <td style={{ padding: "15px 10px", color: "#666", maxWidth: "200px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                            {i.adminNotes || "—"}
                          </td>
                          <td style={{ padding: "15px 10px", textAlign: "right" }}>
                            <button 
                              onClick={() => {
                                setSelectedInquiry(i)
                                setInquiryNotes(i.adminNotes || "")
                              }}
                              style={{ background: "none", border: "none", color: "blue", cursor: "pointer", textDecoration: "underline", fontSize: "11px" }}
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
              <h3 style={{ fontFamily: "var(--serif)", fontSize: "20px", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "30px" }}>Branding & Content Editor</h3>
              
              <div style={{ backgroundColor: "var(--white)", border: "1px solid #eee", padding: "35px" }}>
                <form onSubmit={handleSaveContent} style={{ display: "flex", flexDirection: "column", gap: "25px" }}>
                  
                  {/* Hero Settings */}
                  <div style={{ borderBottom: "1px solid #eee", paddingBottom: "20px" }}>
                    <h4 style={{ fontFamily: "var(--serif)", fontSize: "14px", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "15px", color: "#cf9b1a" }}>Homepage Hero Section</h4>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "15px" }}>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#777", marginBottom: "5px" }}>Hero Heading Title</label>
                        <input type="text" value={contentForm.heroTitle} onChange={(e) => setContentForm({ ...contentForm, heroTitle: e.target.value })} required style={{ width: "100%", padding: "8px", border: "1px solid #ddd", fontSize: "13px" }} />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#777", marginBottom: "5px" }}>Hero Subtitle Tagline</label>
                        <input type="text" value={contentForm.heroSubtitle} onChange={(e) => setContentForm({ ...contentForm, heroSubtitle: e.target.value })} required style={{ width: "100%", padding: "8px", border: "1px solid #ddd", fontSize: "13px" }} />
                      </div>
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#777", marginBottom: "5px" }}>Hero Banner Pitch Description</label>
                      <textarea value={contentForm.heroDescription} onChange={(e) => setContentForm({ ...contentForm, heroDescription: e.target.value })} rows={2} required style={{ width: "100%", padding: "8px", border: "1px solid #ddd", fontSize: "13px", resize: "vertical" }} />
                    </div>
                  </div>

                  {/* Announcement Bar */}
                  <div style={{ borderBottom: "1px solid #eee", paddingBottom: "20px" }}>
                    <h4 style={{ fontFamily: "var(--serif)", fontSize: "14px", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "15px", color: "#cf9b1a" }}>Announcement Bar Banner</h4>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#777", marginBottom: "5px" }}>Banner Text</label>
                      <input type="text" value={contentForm.announcement} onChange={(e) => setContentForm({ ...contentForm, announcement: e.target.value })} required style={{ width: "100%", padding: "8px", border: "1px solid #ddd", fontSize: "13px" }} />
                    </div>
                  </div>

                  {/* About Content */}
                  <div style={{ borderBottom: "1px solid #eee", paddingBottom: "20px" }}>
                    <h4 style={{ fontFamily: "var(--serif)", fontSize: "14px", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "15px", color: "#cf9b1a" }}>About Page & coordinates</h4>
                    <div style={{ marginBottom: "15px" }}>
                      <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#777", marginBottom: "5px" }}>About Page Title</label>
                      <input type="text" value={contentForm.aboutTitle} onChange={(e) => setContentForm({ ...contentForm, aboutTitle: e.target.value })} required style={{ width: "100%", padding: "8px", border: "1px solid #ddd", fontSize: "13px" }} />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#777", marginBottom: "5px" }}>About Page Heritage Narrative</label>
                      <textarea value={contentForm.aboutText} onChange={(e) => setContentForm({ ...contentForm, aboutText: e.target.value })} rows={4} required style={{ width: "100%", padding: "8px", border: "1px solid #ddd", fontSize: "13px", resize: "vertical" }} />
                    </div>
                  </div>

                  {/* Showroom Contacts */}
                  <div>
                    <h4 style={{ fontFamily: "var(--serif)", fontSize: "14px", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "15px", color: "#cf9b1a" }}>Showroom Support Contact details</h4>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "15px" }}>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#777", marginBottom: "5px" }}>Support Hotline Phone</label>
                        <input type="text" value={contentForm.contactPhone} onChange={(e) => setContentForm({ ...contentForm, contactPhone: e.target.value })} required style={{ width: "100%", padding: "8px", border: "1px solid #ddd", fontSize: "13px" }} />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#777", marginBottom: "5px" }}>Sales Inbox Email</label>
                        <input type="email" value={contentForm.contactEmail} onChange={(e) => setContentForm({ ...contentForm, contactEmail: e.target.value })} required style={{ width: "100%", padding: "8px", border: "1px solid #ddd", fontSize: "13px" }} />
                      </div>
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", color: "#777", marginBottom: "5px" }}>Showroom Workshop Address</label>
                      <input type="text" value={contentForm.contactAddress} onChange={(e) => setContentForm({ ...contentForm, contactAddress: e.target.value })} required style={{ width: "100%", padding: "8px", border: "1px solid #ddd", fontSize: "13px" }} />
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
            <div>
              <h3 style={{ fontFamily: "var(--serif)", fontSize: "20px", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "30px" }}>Administrators & User Accounts</h3>

              <div style={{ backgroundColor: "var(--white)", border: "1px solid #eee", padding: "30px", marginBottom: "30px" }}>
                <h4 style={{ fontFamily: "var(--serif)", fontSize: "14px", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "15px" }}>Administrative Access Accounts</h4>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "12px", fontFamily: "var(--sans)", color: "#555" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #eee", paddingBottom: "10px" }}>
                    <span><strong>Username:</strong> admin_atuls</span>
                    <span>Role: Super Administrator</span>
                    <span style={{ color: "green" }}>● Active Session</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #eee", paddingBottom: "10px" }}>
                    <span><strong>Username:</strong> workshop_master</span>
                    <span>Role: Solder floor checker</span>
                    <span style={{ color: "#888" }}>Offline</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #eee", paddingBottom: "10px" }}>
                    <span><strong>Username:</strong> shipping_coordinator</span>
                    <span>Role: BlueDart Logistics Dispatcher</span>
                    <span style={{ color: "#888" }}>Offline</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
      <Footer />
    </>
  )
}
