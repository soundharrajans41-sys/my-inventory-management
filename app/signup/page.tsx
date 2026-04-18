"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "../login/Login.module.css"; 

export default function SignupPage() {
  const router = useRouter();

  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [role, setRole] = useState<string>("Admin");

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (email && password && name) {

      try {
        const checkRes = await fetch(`http://localhost:5000/users?email=${email}`);
        const existingUsers = await checkRes.json();
        
        if (existingUsers.length > 0) {
          alert("User with this email already exists!");
          return;
        }

        const newUser = {
          id: Date.now().toString(),
          name,
          email,
          password,
          role
        };
        
        const res = await fetch("http://localhost:5000/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newUser)
        });

        if (res.ok) {
          alert("Sign up successful! Please log in.");
          router.push("/login");
        } else {
          alert("Failed to create user.");
        }
      } catch (err) {
        console.error(err);
        alert("Error connecting to database. Make sure json-server is running!");
      }
    } else {
      alert("Please fill in all fields.");
    }
  };

  return (
    <div className={styles.container}>
      <form onSubmit={handleSignup} className={styles.form}>
        
        <h2 className={styles.heading}>Sign Up</h2>

        <label className={styles.label}>Name:</label>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={styles.input}
          required
        />

        <label className={styles.label}>Email:</label>
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={styles.input}
          required
        />

        <label className={styles.label}>Password:</label>
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={styles.input}
          required
        />

        <label className={styles.label}>Role:</label>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className={styles.input}
        >
          <option value="Admin">Admin</option>
          <option value="Staff">Staff</option>
          <option value="Viewer">Viewer</option>
        </select>

        <button type="submit" className={styles.button}>
          Sign Up
        </button>

        <p className={styles.linkText}>
          Already have an account?{" "}
          <Link href="/login" className={styles.link}>
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
