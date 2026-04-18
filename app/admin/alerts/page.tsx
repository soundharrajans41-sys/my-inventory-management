"use client";

import React, { useState } from "react";
import { AlertCircle, AlertTriangle, Info, Trash2, ShieldAlert } from "lucide-react";

export default function AlertsPage() {
  const [alerts, setAlerts] = useState([
    { id: 1, type: "critical", msg: "Database connection timeout", time: "10 min ago" },
    { id: 2, type: "warning", msg: "Inventory stock running low on specific SKUs", time: "1 hr ago" },
    { id: 3, type: "info", msg: "Weekly automated report has been generated successfully", time: "3 hr ago" },
  ]);

  const removeAlert = (id: number) => {
    setAlerts(alerts.filter(a => a.id !== id));
  };

  const getAlertIcon = (type: string) => {
    if (type === "critical") return <div className="alert-icon critical"><AlertCircle size={24} /></div>;
    if (type === "warning") return <div className="alert-icon warning"><AlertTriangle size={24} /></div>;
    return <div className="alert-icon info"><Info size={24} /></div>;
  };

  return (
    <>
      <div className="page-header">
        <h2 className="page-title">Notifications & Alerts</h2>
        <button className="btn" onClick={() => setAlerts([])}>
          <ShieldAlert size={18} /> Clear All Alerts
        </button>
      </div>

      <div style={{ maxWidth: "800px" }}>
        {alerts.length === 0 ? (
          <div className="card" style={{ textAlign: "center", color: 'var(--text-muted)' }}>
            No active alerts at this time.
          </div>
        ) : (
          alerts.map(a => (
            <div key={a.id} className="alert-box">
              {getAlertIcon(a.type)}
              <div className="alert-content">
                <p className="alert-title">{a.msg}</p>
                <span className="alert-time">{a.time}</span>
              </div>
              <button className="btn-icon" onClick={() => removeAlert(a.id)}>
                <Trash2 size={16} />
              </button>
            </div>
          ))
        )}
      </div>
    </>
  );
}