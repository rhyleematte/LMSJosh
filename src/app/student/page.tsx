import Link from "next/link";
import { LogOut, ScanFace, FileEdit, MonitorPlay } from "lucide-react";

export default function StudentDashboard() {
  return (
    <div className="page-container">
      <header className="header-nav" style={{ borderRadius: 'var(--radius)', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Student Dashboard</h1>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
           <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>S</div>
           <Link href="/login" title="Log Out" style={{ color: 'var(--text-secondary)' }}>
             <LogOut size={20} />
           </Link>
        </div>
      </header>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
        <div className="glass-panel">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <ScanFace size={24} style={{ color: 'var(--primary)' }} />
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Face ID Check-in</h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Take attendance via webcam using facial recognition.</p>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <Link href="/student/attendance" className="btn btn-primary" style={{ flex: 1 }}>Check In</Link>
            <Link href="/student/register-face" className="btn btn-secondary" style={{ padding: '0.75rem' }} title="Re-Register Face">⚙️</Link>
          </div>
        </div>

        <div className="glass-panel">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <FileEdit size={24} style={{ color: 'var(--warning)' }} />
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Activities & Quizzes</h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>View pending quizzes, interactive activities and your scores.</p>
          <Link href="/student/activities" className="btn btn-secondary" style={{ width: '100%' }}>View Activities</Link>
        </div>

        <div className="glass-panel">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <MonitorPlay size={24} style={{ color: 'var(--success)' }} />
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Live Class</h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Join the teacher's active presentation session.</p>
          <Link href="/student/presentation" className="btn btn-secondary" style={{ width: '100%' }}>Join Session</Link>
        </div>
      </div>
    </div>
  );
}
