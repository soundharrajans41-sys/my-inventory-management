"use client";

import React from "react";
import { BarChart3, TrendingUp, TrendingDown } from "lucide-react";

export default function ReportingPage() {
  return (
    <>
      <div className="page-header">
        <h2 className="page-title">Reporting & Movement</h2>
      </div>

      <div className="dashboard-grid" style={{ marginTop: "2rem" }}>
        
        <div className="card">
          <div className="card-title">
            Today's Sales
            <TrendingUp size={20} style={{ color: '#2ecc71' }} />
          </div>
          <p className="metric-value">$1,240.00</p>
          <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginTop: "0.5rem" }}>+14% from yesterday</p>
        </div>

        <div className="card">
          <div className="card-title">
            Items Sold
            <BarChart3 size={20} style={{ color: 'var(--primary)' }} />
          </div>
          <p className="metric-value">56</p>
          <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginTop: "0.5rem" }}>Across 12 orders</p>
        </div>

        <div className="card">
          <div className="card-title">
            Low Stock Alerts
            <TrendingDown size={20} style={{ color: '#e74c3c' }} />
          </div>
          <p className="metric-value">4</p>
          <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginTop: "0.5rem" }}>Needs immediate restock</p>
        </div>

      </div>

      <div className="card" style={{ marginTop: "2rem" }}>
        <div className="card-title">
          Recent Inventory Movement
        </div>
        <div style={{ marginTop: "1rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
          
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "1rem", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <div>
              <p style={{ fontWeight: 500 }}>Wireless Mouse</p>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>ID: ITM-045 • 10 mins ago</p>
            </div>
            <div style={{ textAlign: "right" }}>
              <p style={{ color: "#2ecc71", fontWeight: 600 }}>+50</p>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>Stock In</p>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "1rem", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <div>
              <p style={{ fontWeight: 500 }}>Mechanical Keyboard</p>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>ID: ITM-046 • 1 hour ago</p>
            </div>
            <div style={{ textAlign: "right" }}>
              <p style={{ color: "#e74c3c", fontWeight: 600 }}>-2</p>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>Order ORD-001</p>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <p style={{ fontWeight: 500 }}>27" 4K Monitor</p>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>ID: ITM-047 • 3 hours ago</p>
            </div>
            <div style={{ textAlign: "right" }}>
              <p style={{ color: "#e74c3c", fontWeight: 600 }}>-5</p>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>Order ORD-002</p>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
