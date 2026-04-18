"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";

// Read-only static data
const data = [
  { id: "1", name: "Wireless Headphones", stock: 145, status: 'In Stock' },
  { id: "2", name: "Ergonomic Chair", stock: 12, status: 'Low Stock' },
  { id: "3", name: "Mechanical Keyboard", stock: 0, status: 'Out of Stock' },
];

export default function ViewerInventoryPage() {
  const [search, setSearch] = useState("");

  const items = data.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.id.toLowerCase().includes(search.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    if (status === 'In Stock') return <span className="badge success">{status}</span>;
    if (status === 'Low Stock') return <span className="badge warning">{status}</span>;
    return <span className="badge danger">{status}</span>;
  };

  return (
    <>
      <div className="page-header">
        <h2 className="page-title">Inventory Overview</h2>
      </div>

      <div className="admin-input-wrapper">
        <Search size={18} />
        <input
          type="text"
          placeholder="Search by name or SKU..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>SKU</th>
              <th>Product Name</th>
              <th>Status</th>
              <th>Stock</th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => (
              <tr key={item.id}>
                <td style={{ fontWeight: 600, color: 'var(--primary)' }}>{item.id}</td>
                <td>{item.name}</td>
                <td>{getStatusBadge(item.status)}</td>
                <td style={{ fontWeight: item.stock === 0 ? 'bold' : 'normal', color: item.stock === 0 ? 'var(--danger)' : 'inherit' }}>
                  {item.stock}
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td colSpan={4} style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                  No items found matching your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
