"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Package, 
  BarChart3, 
  LogOut
} from "lucide-react";
import "../admin/admin.css";

export default function ViewerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const navItems = [
    { name: "Inventory", href: "/viewer/inventory", icon: Package },
    { name: "Reports", href: "/viewer/reports", icon: BarChart3 },
  ];

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="sidebar-header">
          Viewer Portal
        </div>
        <nav className="sidebar-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname.startsWith(item.href);
            return (
              <Link 
                key={item.name} 
                href={item.href}
                className={`nav-item ${isActive ? "active" : ""}`}
              >
                <Icon size={20} />
                {item.name}
              </Link>
            );
          })}
        </nav>
        <div className="sidebar-nav" style={{ flex: 'none', paddingBottom: '32px' }}>
          <button 
            className="nav-item"
            style={{ width: '100%', background: 'transparent', border: 'none', cursor: 'pointer', fontFamily: 'inherit', outline: 'none', fontSize: '0.95rem' }}
            onClick={() => {
              if (typeof window !== 'undefined') {
                localStorage.removeItem("user");
                window.location.href = "/login";
              }
            }}
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        {/* Topbar */}
        <header className="admin-topbar">
          <div className="topbar-profile">
            <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>Viewer Role</span>
            <div className="avatar">V</div>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <div className="admin-content">
          {children}
        </div>
      </main>
    </div>
  );
}
