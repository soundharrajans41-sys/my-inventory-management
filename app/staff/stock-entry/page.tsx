"use client";

import React, { useState } from "react";
import { PackagePlus } from "lucide-react";

export default function StockEntryPage() {
  const [itemName, setItemName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [supplier, setSupplier] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemName || !quantity) return;

    try {
      // First try to find by ID
      const res = await fetch(`http://localhost:5000/inventory?id=${itemName}`);
      const data = await res.json();

      let itemToUpdate = null;

      if (data.length > 0) {
        itemToUpdate = data[0];
      } else {
        // Try finding by name
        const nameRes = await fetch(`http://localhost:5000/inventory?name=${itemName}`);
        const nameData = await nameRes.json();
        if (nameData.length > 0) {
          itemToUpdate = nameData[0];
        }
      }

      if (itemToUpdate) {
        const updatedStock = itemToUpdate.stock + parseInt(quantity);
        const patchRes = await fetch(`http://localhost:5000/inventory/${itemToUpdate.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ stock: updatedStock, status: updatedStock > 0 ? "In Stock" : "Out of Stock" })
        });
        
        if (patchRes.ok) {
          alert(`Stock updated! New stock for ${itemToUpdate.name} is ${updatedStock}.`);
        } else {
          alert("Failed to update stock.");
        }
      } else {
        // Create new item
        const newItem = {
          id: Date.now().toString(),
          name: itemName,
          category: "General",
          stock: parseInt(quantity),
          price: 0,
          status: "In Stock"
        };
        const postRes = await fetch("http://localhost:5000/inventory", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newItem)
        });

        if (postRes.ok) {
          alert(`New stock added: ${quantity} x ${itemName} from ${supplier}`);
        } else {
          alert("Failed to add new stock.");
        }
      }
    } catch (err) {
      console.error(err);
      alert("Error communicating with the database.");
    }

    setItemName("");
    setQuantity("");
    setSupplier("");
  };

  return (
    <>
      <div className="page-header">
        <h2 className="page-title">Stock Entry</h2>
      </div>

      <div className="card" style={{ maxWidth: "600px", marginTop: "2rem" }}>
        <div className="card-title" style={{ marginBottom: "1.5rem" }}>
          Receive New Stock
          <PackagePlus size={20} style={{ color: 'var(--primary)' }} />
        </div>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Item Name / ID</label>
            <input 
              type="text" 
              required
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', background: 'rgba(255, 255, 255, 0.05)', color: 'var(--text-primary)', outline: 'none' }}
              placeholder="e.g. Wireless Mouse"
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Quantity Received</label>
            <input 
              type="number" 
              required
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', background: 'rgba(255, 255, 255, 0.05)', color: 'var(--text-primary)', outline: 'none' }}
              placeholder="e.g. 50"
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Supplier</label>
            <input 
              type="text" 
              required
              value={supplier}
              onChange={(e) => setSupplier(e.target.value)}
              style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', background: 'rgba(255, 255, 255, 0.05)', color: 'var(--text-primary)', outline: 'none' }}
              placeholder="e.g. TechCorp Inc."
            />
          </div>

          <button 
            type="submit" 
            style={{ marginTop: '1rem', padding: '0.75rem', background: 'var(--primary)', color: 'white', borderRadius: '0.5rem', border: 'none', cursor: 'pointer', fontWeight: 600 }}
          >
            Add to Inventory
          </button>
        </form>
      </div>
    </>
  );
}
