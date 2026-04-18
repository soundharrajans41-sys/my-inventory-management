import fs from 'fs';
import path from 'path';

const roles = ['admin', 'staff', 'viewer'];
const baseDir = 'c:/Users/admin/Desktop/my-inventory-app/app';

const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

roles.forEach(role => {
  const capRole = capitalize(role);
  const dashboardPath = role === 'admin' ? '/admin/dashboard' : role === 'staff' ? '/staff/dashboard' : '/viewer/inventory';

  // Login Page
  const loginDir = path.join(baseDir, role, 'login');
  fs.mkdirSync(loginDir, { recursive: true });
  fs.writeFileSync(path.join(loginDir, 'page.tsx'), `
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "../../login/Login.module.css"; 

export default function ${capRole}LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const res = await fetch(\`http://localhost:5000/users?email=\${email}\`);
      const users = await res.json();

      if (users.length > 0 && users[0].password === password) {
        const loggedInUser = users[0];
        if (loggedInUser.role.toLowerCase() !== "${role}") {
          alert("Access Denied: You are not authorized for this portal.");
          return;
        }

        localStorage.setItem("user", JSON.stringify({ 
          email: loggedInUser.email, 
          name: loggedInUser.name, 
          role: loggedInUser.role 
        }));
        alert("Login successful!");
        router.push("${dashboardPath}");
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
        
        <h2 className={styles.heading}>${capRole} Login</h2>

        <label className={styles.label}>Email:</label>
        <input
          type="email"
          placeholder="Enter ${capRole} Email"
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
          <Link href="/${role}/signup" className={styles.link}>
            Sign up
          </Link>
        </p>
      </form>
    </div>
  );
}
`.trim());

  // Signup Page
  const signupDir = path.join(baseDir, role, 'signup');
  fs.mkdirSync(signupDir, { recursive: true });
  fs.writeFileSync(path.join(signupDir, 'page.tsx'), `
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "../../login/Login.module.css"; 

export default function ${capRole}SignupPage() {
  const router = useRouter();

  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const roleValue = "${capRole}";

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (email && password && name) {
      try {
        const checkRes = await fetch(\`http://localhost:5000/users?email=\${email}\`);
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
          role: roleValue
        };
        
        const res = await fetch("http://localhost:5000/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newUser)
        });

        if (res.ok) {
          alert("Sign up successful! Please log in.");
          router.push("/${role}/login");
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
        
        <h2 className={styles.heading}>${capRole} Sign Up</h2>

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

        <button type="submit" className={styles.button}>
          Sign Up as ${capRole}
        </button>

        <p className={styles.linkText}>
          Already have an account?{" "}
          <Link href="/${role}/login" className={styles.link}>
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
`.trim());

});

const homePageContent = `
import Link from "next/link";
import styles from "./login/Login.module.css"; 

export default function Home() {
  return (
    <div className={styles.container}>
      <div className={styles.form} style={{ width: '400px', alignItems: 'center' }}>
        <h2 className={styles.heading}>Inventory System</h2>
        <p className={styles.label} style={{ marginBottom: '20px', textAlign: 'center' }}>Please select your portal to continue</p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', width: '100%' }}>
          <Link href="/admin/login" style={{ textDecoration: 'none' }}>
            <button className={styles.button} style={{ width: '100%', background: 'var(--primary)' }}>Admin Portal</button>
          </Link>
          <Link href="/staff/login" style={{ textDecoration: 'none' }}>
            <button className={styles.button} style={{ width: '100%', background: 'var(--accent)' }}>Staff Portal</button>
          </Link>
          <Link href="/viewer/login" style={{ textDecoration: 'none' }}>
            <button className={styles.button} style={{ width: '100%', background: '#475569' }}>Viewer Portal</button>
          </Link>
        </div>

        <p className={styles.linkText} style={{ marginTop: '20px' }}>
          Don't have an account yet? 
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '5px' }}>
          <Link href="/admin/signup" className={styles.link}>Admin</Link> | 
          <Link href="/staff/signup" className={styles.link}>Staff</Link> | 
          <Link href="/viewer/signup" className={styles.link}>Viewer</Link>
        </div>
      </div>
    </div>
  );
}
`;
fs.writeFileSync(path.join(baseDir, 'page.tsx'), homePageContent.trim());

console.log("Created all 6 separate login and signup pages, and updated landing page successfully!");
