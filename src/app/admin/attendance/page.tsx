"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Clock, Power, ShieldCheck, UserX } from "lucide-react";

export default function AdminAttendancePage() {
  const [isOpen, setIsOpen] = useState(false);
  const [students] = useState([
    { id: "1", name: "Alice Johnson", status: "PRESENT", time: "08:14 AM" },
    { id: "2", name: "Bob Smith", status: "LATE", time: "08:35 AM" },
    { id: "3", name: "Charlie Davis", status: "ABSENT", time: "-" },
  ]);

  return (
    <div className="page-container">
      <header className="header-nav" style={{ borderRadius: 'var(--radius)', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link href="/admin" className="btn btn-secondary" style={{ padding: '0.5rem' }}>
            <ArrowLeft size={20} />
          </Link>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Attendance Management</h1>
        </div>
        
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="btn"
          style={{ 
            background: isOpen ? 'rgba(239, 68, 68, 0.2)' : 'rgba(16, 185, 129, 0.2)',
            color: isOpen ? 'var(--danger)' : 'var(--success)',
            border: `1px solid ${isOpen ? 'var(--danger)' : 'var(--success)'}`
          }}
        >
          <Power size={18} style={{ marginRight: '0.5rem' }} />
          {isOpen ? "Close Attendance Window" : "Open Attendance Check-in"}
        </button>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem' }}>
        <div className="glass-panel" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--surface-border)' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Live Attendance Log</h2>
          </div>
          
          <div style={{ width: '100%', overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: 'rgba(255,255,255,0.05)' }}>
                  <th style={{ padding: '1rem 1.5rem', color: 'var(--text-secondary)' }}>Student Name</th>
                  <th style={{ padding: '1rem 1.5rem', color: 'var(--text-secondary)' }}>Status</th>
                  <th style={{ padding: '1rem 1.5rem', color: 'var(--text-secondary)' }}>Time</th>
                </tr>
              </thead>
              <tbody>
                {students.map(s => (
                  <tr key={s.id} style={{ borderBottom: '1px solid var(--surface-border)' }}>
                    <td style={{ padding: '1rem 1.5rem', fontWeight: 500 }}>{s.name}</td>
                    <td style={{ padding: '1rem 1.5rem' }}>
                      <span style={{ 
                        padding: '0.25rem 0.75rem', 
                        borderRadius: '99px',
                        fontSize: '0.875rem',
                        fontWeight: 600,
                        background: s.status === 'PRESENT' ? 'rgba(16, 185, 129, 0.2)' : (s.status === 'LATE' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(239, 68, 68, 0.2)'),
                        color: s.status === 'PRESENT' ? 'var(--success)' : (s.status === 'LATE' ? 'var(--warning)' : 'var(--danger)')
                      }}>
                        {s.status}
                      </span>
                    </td>
                    <td style={{ padding: '1rem 1.5rem', color: 'var(--text-secondary)' }}>{s.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.125rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShieldCheck size={20} style={{ color: 'var(--primary)' }} /> Status Overview
            </h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Present</span>
              <span style={{ fontWeight: 600, color: 'var(--success)' }}>1</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Late</span>
              <span style={{ fontWeight: 600, color: 'var(--warning)' }}>1</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Absent</span>
              <span style={{ fontWeight: 600, color: 'var(--danger)' }}>1</span>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '1.5rem', flex: 1 }}>
            <h3 style={{ fontSize: '1.125rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Clock size={20} style={{ color: 'var(--primary)' }} /> Settings
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1rem' }}>
              Configure when attendance is automatically marked as Late or Absent.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label className="input-label">Late Threshold</label>
                <input type="time" className="input-field" defaultValue="08:15" />
              </div>
              <div>
                <label className="input-label">Absent Threshold</label>
                <input type="time" className="input-field" defaultValue="09:00" />
              </div>
              <button className="btn btn-primary" style={{ marginTop: '0.5rem' }}>Save Settings</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
