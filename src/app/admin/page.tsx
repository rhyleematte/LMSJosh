import Link from "next/link";
import { LogOut, Users, FileText, Presentation } from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="page-container">
      <header className="header-nav" style={{ borderRadius: 'var(--radius)', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Teacher Admin Dashboard</h1>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
           <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>T</div>
           <Link href="/admin/login" title="Log Out" style={{ color: 'var(--text-secondary)' }}>
             <LogOut size={20} />
           </Link>
        </div>
      </header>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
        <div className="glass-panel">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <Users size={24} style={{ color: 'var(--primary)' }} />
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Attendance</h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Open attendance windows and view student Face ID check-ins.</p>
          <Link href="/admin/attendance" className="btn btn-secondary" style={{ width: '100%' }}>Manage Attendance</Link>
        </div>

        <div className="glass-panel">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <FileText size={24} style={{ color: 'var(--accent)' }} />
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Activities</h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Create quizzes, match type, drag & drop, or auto-generate.</p>
          <Link href="/admin/activities" className="btn btn-secondary" style={{ width: '100%' }}>Manage Activities</Link>
        </div>

        <div className="glass-panel">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <Presentation size={24} style={{ color: 'var(--success)' }} />
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Presentations</h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Broadcast lessons live to connected students seamlessly.</p>
          <Link href="/admin/presentation" className="btn btn-secondary" style={{ width: '100%' }}>Start Live Session</Link>
        </div>
      </div>
    </div>
  );
}
