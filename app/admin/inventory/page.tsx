"use client";

import React, { useState, useEffect } from "react";
import { Search, Trash2, Plus, X } from "lucide-react";

export default function InventoryPage() {
  const [items, setItems] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [newName, setNewName] = useState("");
  const [newId, setNewId] = useState("");
  const [newStock, setNewStock] = useState("");
  const [newStatus, setNewStatus] = useState("In Stock");

  const fetchItems = async () => {
    try {
      const res = await fetch("http://localhost:5000/inventory");
      const data = await res.json();
      setItems(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleAddItem = async () => {
    if (!newName || !newId || !newStock) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      const newItem = {
        id: newId,
        name: newName,
        stock: parseInt(newStock),
        status: newStatus
      };
      
      const res = await fetch("http://localhost:5000/inventory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newItem)
      });

      if (res.ok) {
        alert("Item added successfully!");
        setIsModalOpen(false);
        setNewName("");
        setNewId("");
        setNewStock("");
        setNewStatus("In Stock");
        fetchItems();
      } else {
        alert("Failed to create item.");
      }
    } catch (err) {
      console.error(err);
      alert("Error adding item.");
    }
  };

  const handleDeleteItem = async (id: string) => {
    if (!confirm("Are you sure you want to delete this item?")) return;
    try {
      const res = await fetch(`http://localhost:5000/inventory/${id}`, {
        method: "DELETE"
      });
      if (res.ok) {
        alert("Item deleted!");
        fetchItems();
      } else {
        alert("Failed to delete item.");
      }
    } catch (err) {
      console.error(err);
      alert("Error deleting item.");
    }
  };

  const filteredItems = items.filter(item =>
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
        <h2 className="page-title">Inventory Management</h2>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={18} /> Add Item
        </button>
      </div>

      <div className="admin-input-wrapper">
        <Search size={18} />
        <input
          type="text"
          placeholder="Search by name..."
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
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredItems.map(item => (
              <tr key={item.id}>
                <td style={{ fontWeight: 600, color: 'var(--primary)' }}>{item.id}</td>
                <td>{item.name}</td>
                <td>{getStatusBadge(item.status)}</td>
                <td style={{ fontWeight: item.stock === 0 ? 'bold' : 'normal', color: item.stock === 0 ? 'var(--danger)' : 'inherit' }}>
                  {item.stock}
                </td>
                <td>
                  <button className="btn-icon" onClick={() => handleDeleteItem(item.id)}>
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
            {filteredItems.length === 0 && (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', padding: - '40px', color: 'var(--text-muted)' }}>
                  No items found matching your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setIsModalOpen(false)}>
              <X size={20} />
            </button>
            <h3 style={{ marginTop: 0, marginBottom: '24px', fontSize: '1.5rem', color: 'var(--text-main)' }}>Add New Item</h3>
            
            <div className="form-group">
              <label>Product Name</label>
              <input type="text" placeholder="e.g. Ergonomic Chair" value={newName} onChange={e => setNewName(e.target.value)} />
            </div>
            
            <div className="form-group">
              <label>SKU</label>
              <input type="text" placeholder="e.g. SKU-1049" value={newId} onChange={e => setNewId(e.target.value)} />
            </div>
            
            <div className="form-group">
              <label>Initial Stock</label>
              <input type="number" placeholder="e.g. 50" min="0" value={newStock} onChange={e => setNewStock(e.target.value)} />
            </div>
            
            <div className="form-group">
              <label>Status</label>
              <select value={newStatus} onChange={e => setNewStatus(e.target.value)}>
                <option value="In Stock">In Stock</option>
                <option value="Low Stock">Low Stock</option>
                <option value="Out of Stock">Out of Stock</option>
              </select>
            </div>
            
            <div className="modal-actions">
              <button className="btn" onClick={() => setIsModalOpen(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleAddItem}>
                Save Item
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}