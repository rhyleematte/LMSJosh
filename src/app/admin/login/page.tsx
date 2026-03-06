"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, User, ShieldCheck } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would verify admin credentials against the DB
    router.push("/admin");
  };

  return (
    <div className="page-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
      <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '400px', borderTop: '4px solid var(--primary)' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
          <div style={{ padding: '1rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '50%' }}>
            <ShieldCheck size={32} style={{ color: 'var(--primary)' }} />
          </div>
        </div>
        <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '0.5rem', fontWeight: 700 }}>Teacher Portal</h2>
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '2rem' }}>Secure access for administrators</p>
        
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <label className="input-label" htmlFor="email">Teacher Email</label>
            <div style={{ position: 'relative' }}>
              <User size={18} style={{ position: 'absolute', top: '12px', left: '12px', color: 'var(--text-secondary)' }} />
              <input 
                id="email"
                type="email" 
                className="input-field" 
                placeholder="teacher@school.edu" 
                style={{ paddingLeft: '2.5rem' }}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>
          <div>
            <label className="input-label" htmlFor="password">Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', top: '12px', left: '12px', color: 'var(--text-secondary)' }} />
              <input 
                id="password"
                type="password" 
                className="input-field" 
                placeholder="••••••••" 
                style={{ paddingLeft: '2.5rem' }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
            Access Dashboard
          </button>
        </form>
        
        <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', textAlign: 'center', fontSize: '0.875rem' }}>
          <div style={{ paddingBottom: '0.5rem', borderBottom: '1px solid var(--surface-border)' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Don't have a Teacher account? </span>
            <a href="/admin/register" style={{ color: 'var(--primary)', fontWeight: 500 }}>Register now</a>
          </div>
          <a href="/login" style={{ color: 'var(--text-secondary)', fontWeight: 500, marginTop: '0.5rem' }}>Return to Student Login</a>
        </div>
      </div>
    </div>
  );
}
