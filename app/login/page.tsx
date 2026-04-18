"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./Login.module.css"; 

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const res = await fetch(`http://localhost:5000/users?email=${email}`);
      const users = await res.json();

      if (users.length > 0 && users[0].password === password) {
        const loggedInUser = users[0];
        localStorage.setItem("user", JSON.stringify({ 
          email: loggedInUser.email, 
          name: loggedInUser.name, 
          role: loggedInUser.role 
        }));
        alert("Login successful!");
        const userRole = loggedInUser.role.toLowerCase();
        if (userRole === "staff") {
          router.push("/staff/dashboard");
        } else if (userRole === "viewer") {
          router.push("/viewer/inventory");
        } else {
          router.push("/admin/dashboard");
        }
      } else {
        alert("Invalid Email or Password");
      }
    } catch (err) {
      console.error(err);
      alert("Error connecting to database. Make sure json-server is running!");
    }
  };

  return (
    <div className={styles.container}>
      <form onSubmit={handleLogin} className={styles.form}>
        
        <h2 className={styles.heading}>Login</h2>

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

        <button type="submit" className={styles.button}>
          Login
        </button>

        <p className={styles.linkText}>
          Don&apos;t have an account?{" "}
          <Link href="/signup" className={styles.link}>
            Sign up
          </Link>
        </p>
      </form>
    </div>
  );
}
