"use client";

import React from "react";
import { DownloadCloud, Calendar, TrendingUp } from "lucide-react";

export default function ReportsPage() {
  return (
    <>
      <div className="page-header">
        <h1 className="page-title">Analytics & Reports</h1>

        <div style={{ display: "flex", gap: "12px" }}>
          <button className="btn">
            <Calendar size={16} /> Last 7 Days
          </button>

          <button className="btn btn-primary" onClick={() => alert("Reports exported successfully as CSV!")}>
            <DownloadCloud size={16} /> Export CSV
          </button>
        </div>
      </div>
      
      <div className="card" style={{ maxWidth: '600px' }}>
        <div className="card-title">
          Financial Summary
          <TrendingUp size={20} className="text-secondary" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' }}>
            <div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '4px' }}>Total Revenue</p>
              <h3 style={{ fontSize: '1.8rem', color: 'var(--secondary)', margin: 0 }}>₹50,000</h3>
            </div>
            <div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '4px' }}>Total Cost</p>
              <h3 style={{ fontSize: '1.8rem', color: 'var(--danger)', margin: 0 }}>₹30,000</h3>
            </div>
        </div>
        
        <div style={{ width: '100%', height: '1px', background: 'var(--glass-border)', margin: '20px 0' }} />
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '1.1rem', fontWeight: 500 }}>Net Profit</span>
            <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)' }}>₹20,000</span>
        </div>
      </div>
    </>
  );
}