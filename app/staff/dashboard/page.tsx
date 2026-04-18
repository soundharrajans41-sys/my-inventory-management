"use client";

import React from "react";
import { PackagePlus, ShoppingCart, BarChart3, Clock } from "lucide-react";
import { useRouter } from "next/navigation";

export default function StaffDashboardPage() {
  const router = useRouter();

  return (
    <>
      <div className="page-header">
        <h2 className="page-title">Staff Dashboard</h2>
      </div>

      <div className="dashboard-grid">
        
        <div className="card">
          <div className="card-title">
            Recent Entries
            <PackagePlus size={20} style={{ color: 'var(--primary)' }} />
          </div>
          <p className="metric-value">12 Items</p>
        </div>

        <div className="card">
          <div className="card-title">
            Orders Processed
            <ShoppingCart size={20} style={{ color: 'var(--secondary)' }} />
          </div>
          <p className="metric-value">45</p>
        </div>

        <div className="card">
          <div className="card-title">
            Reports Viewed
            <BarChart3 size={20} style={{ color: 'var(--accent)' }} />
          </div>
          <p className="metric-value">8</p>
        </div>

        <div className="card">
          <div className="card-title">
            Pending Tasks
            <Clock size={20} style={{ color: 'var(--warning-color, #f39c12)' }} />
          </div>
          <p className="metric-value">2</p>
        </div>

      </div>

      <div className="page-header" style={{ marginTop: '2rem' }}>
        <h3 className="page-title" style={{ fontSize: '1.25rem' }}>Quick Actions</h3>
      </div>
      <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
        <button 
          className="button" 
          onClick={() => router.push('/staff/stock-entry')}
          style={{ width: 'auto', padding: '0.75rem 1.5rem', background: 'var(--primary)', color: 'white', borderRadius: '0.5rem', cursor: 'pointer', border: 'none' }}
        >
          + Receive Stock
        </button>
        <button 
          className="button" 
          onClick={() => router.push('/staff/sales-orders')}
          style={{ width: 'auto', padding: '0.75rem 1.5rem', background: 'var(--secondary)', color: 'white', borderRadius: '0.5rem', cursor: 'pointer', border: 'none' }}
        >
          Process Order
        </button>
      </div>
    </>
  );
}
