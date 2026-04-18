"use client";

import React from "react";
import { DollarSign, Package, Users, AlertTriangle } from "lucide-react";

export default function DashboardPage() {
  return (
    <>
      <div className="page-header">
        <h2 className="page-title">Dashboard Overview</h2>
      </div>

      <div className="dashboard-grid">
        
        <div className="card">
          <div className="card-title">
            Total Value
            <DollarSign size={20} style={{ color: 'var(--secondary)' }} />
          </div>
          <p className="metric-value">$84,000</p>
        </div>

        <div className="card">
          <div className="card-title">
            Products
            <Package size={20} style={{ color: 'var(--primary)' }} />
          </div>
          <p className="metric-value">1,204</p>
        </div>

        <div className="card">
          <div className="card-title">
            Users
            <Users size={20} style={{ color: 'var(--accent)' }} />
          </div>
          <p className="metric-value">64</p>
        </div>

        <div className="card">
          <div className="card-title">
            Alerts
            <AlertTriangle size={20} style={{ color: 'var(--danger)' }} />
          </div>
          <p className="metric-value">3</p>
        </div>

      </div>
    </>
  );
}