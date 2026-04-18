"use client";

import React, { useState, useEffect } from "react";
import { Search, Trash2, UserPlus, X } from "lucide-react";

export default function UsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newRole, setNewRole] = useState("Staff");

  const fetchUsers = async () => {
    try {
      const res = await fetch("http://localhost:5000/users");
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleAddUser = async () => {
    if (!newName || !newEmail || !newPassword) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      const newUser = {
        id: Date.now().toString(),
        name: newName,
        email: newEmail,
        password: newPassword,
        role: newRole
      };
      
      const res = await fetch("http://localhost:5000/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser)
      });

      if (res.ok) {
        alert("User added successfully!");
        setIsModalOpen(false);
        setNewName("");
        setNewEmail("");
        setNewPassword("");
        setNewRole("Staff");
        fetchUsers();
      } else {
        alert("Failed to create user.");
      }
    } catch (err) {
      console.error(err);
      alert("Error adding user.");
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (!confirm("Are you sure you want to delete this user?")) return;
    try {
      const res = await fetch(`http://localhost:5000/users/${id}`, {
        method: "DELETE"
      });
      if (res.ok) {
        alert("User deleted!");
        fetchUsers();
      } else {
        alert("Failed to delete user.");
      }
    } catch (err) {
      console.error(err);
      alert("Error deleting user.");
    }
  };

  const filtered = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase()) || 
    user.email.toLowerCase().includes(search.toLowerCase())
  );

  const getRoleBadge = (role: string) => {
    if (role === 'Admin') return <span className="badge danger">{role}</span>;
    if (role === 'Manager') return <span className="badge warning">{role}</span>;
    return <span className="badge info">{role}</span>;
  };

  return (
    <>
      <div className="page-header">
        <h2 className="page-title">User Management</h2>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <UserPlus size={18} /> Add User
        </button>
      </div>

      <div className="admin-input-wrapper">
        <Search size={18} />
        <input
          type="text"
          placeholder="Search users by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>User Name</th>
              <th>Email Address</th>
              <th>Role</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(user => (
              <tr key={user.id}>
                <td style={{ fontWeight: 500 }}>{user.name}</td>
                <td style={{ color: 'var(--text-muted)' }}>{user.email}</td>
                <td>{getRoleBadge(user.role)}</td>
                <td>
                  <button className="btn-icon" onClick={() => handleDeleteUser(user.id)}>
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}

            {filtered.length === 0 && (
              <tr>
                <td colSpan={4} style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                  No users found.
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
            <h3 style={{ marginTop: 0, marginBottom: '24px', fontSize: '1.5rem', color: 'var(--text-main)' }}>Add New User</h3>
            
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" placeholder="e.g. John Doe" value={newName} onChange={e => setNewName(e.target.value)} />
            </div>
            
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" placeholder="e.g. john@example.com" value={newEmail} onChange={e => setNewEmail(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input type="password" placeholder="Enter password" value={newPassword} onChange={e => setNewPassword(e.target.value)} />
            </div>
            
            <div className="form-group">
              <label>Role</label>
              <select value={newRole} onChange={e => setNewRole(e.target.value)}>
                <option value="Staff">Staff</option>
                <option value="Viewer">Viewer</option>
                <option value="Manager">Manager</option>
                <option value="Admin">Admin</option>
              </select>
            </div>
            
            <div className="modal-actions">
              <button className="btn" onClick={() => setIsModalOpen(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleAddUser}>
                Add User
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}