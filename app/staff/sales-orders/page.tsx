"use client";

import React, { useState, useEffect } from "react";
import { ShoppingCart, Plus, X, Trash2 } from "lucide-react";

export default function SalesOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [newCustomer, setNewCustomer] = useState("");
  const [newItems, setNewItems] = useState("");
  const [newTotal, setNewTotal] = useState("");

  const fetchOrders = async () => {
    try {
      const res = await fetch("http://localhost:5000/orders");
      const data = await res.json();
      setOrders(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch orders, make sure json-server is running", err);
      setOrders([]);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleAddOrder = async () => {
    if (!newCustomer || !newItems || !newTotal) {
      alert("Please fill in all fields.");
      return;
    }

    const newOrder = {
      id: `ORD-${Math.floor(Math.random() * 10000)}`,
      customer: newCustomer,
      items: parseInt(newItems),
      total: newTotal,
      status: "Pending"
    };

    try {
      const res = await fetch("http://localhost:5000/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newOrder)
      });

      if (res.ok) {
        alert("Order added successfully!");
        setIsModalOpen(false);
        setNewCustomer("");
        setNewItems("");
        setNewTotal("");
        fetchOrders();
      } else {
        alert("Failed to add order.");
      }
    } catch (err) {
      console.error(err);
      alert("Error adding order.");
    }
  };

  const processOrder = async (id: string, currentOrder: any) => {
    try {
      const res = await fetch(`http://localhost:5000/orders/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...currentOrder, status: "Processing" })
      });
      if (res.ok) {
        alert(`Order ${id} is now processing.`);
        fetchOrders();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteOrder = async (id: string) => {
    if (!confirm("Are you sure you want to delete this order?")) return;
    try {
      const res = await fetch(`http://localhost:5000/orders/${id}`, {
        method: "DELETE"
      });
      if (res.ok) {
        alert("Order deleted!");
        fetchOrders();
      } else {
        alert("Failed to delete order.");
      }
    } catch (err) {
      console.error(err);
      alert("Error deleting order.");
    }
  };

  return (
    <>
      <div className="page-header">
        <h2 className="page-title">Sales & Orders Management</h2>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={18} /> Add Order
        </button>
      </div>

      <div className="card" style={{ marginTop: "2rem", padding: "0" }}>
        <div style={{ padding: "1.5rem", borderBottom: "1px solid var(--border-color)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div className="card-title" style={{ margin: 0 }}>
            Recent Orders
            <ShoppingCart size={20} style={{ color: 'var(--secondary)' }} />
          </div>
        </div>
        
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
            <thead>
              <tr style={{ background: "rgba(255,255,255,0.02)", borderBottom: "1px solid var(--border-color)" }}>
                <th style={{ padding: "1rem", color: "var(--text-secondary)", fontWeight: 500, fontSize: "0.875rem" }}>Order ID</th>
                <th style={{ padding: "1rem", color: "var(--text-secondary)", fontWeight: 500, fontSize: "0.875rem" }}>Customer</th>
                <th style={{ padding: "1rem", color: "var(--text-secondary)", fontWeight: 500, fontSize: "0.875rem" }}>Items</th>
                <th style={{ padding: "1rem", color: "var(--text-secondary)", fontWeight: 500, fontSize: "0.875rem" }}>Total</th>
                <th style={{ padding: "1rem", color: "var(--text-secondary)", fontWeight: 500, fontSize: "0.875rem" }}>Status</th>
                <th style={{ padding: "1rem", color: "var(--text-secondary)", fontWeight: 500, fontSize: "0.875rem" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <td style={{ padding: "1rem", fontSize: "0.9rem", fontWeight: 600 }}>{order.id}</td>
                  <td style={{ padding: "1rem", fontSize: "0.9rem" }}>{order.customer}</td>
                  <td style={{ padding: "1rem", fontSize: "0.9rem" }}>{order.items}</td>
                  <td style={{ padding: "1rem", fontSize: "0.9rem" }}>{order.total}</td>
                  <td style={{ padding: "1rem", fontSize: "0.9rem" }}>
                    <span style={{ 
                      padding: "0.25rem 0.75rem", 
                      borderRadius: "1rem", 
                      fontSize: "0.75rem", 
                      fontWeight: 600,
                      background: order.status === 'Pending' ? 'rgba(243, 156, 18, 0.2)' : order.status === 'Processing' ? 'rgba(52, 152, 219, 0.2)' : 'rgba(46, 204, 113, 0.2)',
                      color: order.status === 'Pending' ? '#f39c12' : order.status === 'Processing' ? '#3498db' : '#2ecc71'
                    }}>
                      {order.status}
                    </span>
                  </td>
                  <td style={{ padding: "1rem", fontSize: "0.9rem", display: "flex", gap: "10px" }}>
                    {order.status === 'Pending' && (
                      <button 
                        onClick={() => processOrder(order.id, order)}
                        style={{ padding: "0.4rem 0.8rem", background: "rgba(255,255,255,0.1)", color: "white", borderRadius: "0.5rem", border: "1px solid rgba(255,255,255,0.2)", cursor: "pointer", fontSize: "0.75rem" }}
                      >
                        Process
                      </button>
                    )}
                    <button 
                      onClick={() => handleDeleteOrder(order.id)}
                      style={{ padding: "0.4rem 0.6rem", background: "rgba(231, 76, 60, 0.1)", color: "#e74c3c", borderRadius: "0.5rem", border: "1px solid rgba(231, 76, 60, 0.2)", cursor: "pointer" }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ textAlign: "center", padding: "2rem", color: "var(--text-muted)" }}>
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setIsModalOpen(false)}>
              <X size={20} />
            </button>
            <h3 style={{ marginTop: 0, marginBottom: '24px', fontSize: '1.5rem', color: 'var(--text-main)' }}>Add New Order</h3>
            
            <div className="form-group">
              <label>Customer Name</label>
              <input type="text" placeholder="e.g. Jane Doe" value={newCustomer} onChange={e => setNewCustomer(e.target.value)} />
            </div>
            
            <div className="form-group">
              <label>Number of Items</label>
              <input type="number" placeholder="e.g. 3" min="1" value={newItems} onChange={e => setNewItems(e.target.value)} />
            </div>
            
            <div className="form-group">
              <label>Total Price (e.g. $150.00)</label>
              <input type="text" placeholder="e.g. $150.00" value={newTotal} onChange={e => setNewTotal(e.target.value)} />
            </div>
            
            <div className="modal-actions">
              <button className="btn" onClick={() => setIsModalOpen(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleAddOrder}>
                Save Order
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
