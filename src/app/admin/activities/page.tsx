import Link from "next/link";
import { ArrowLeft, Plus, FileUp, FileText } from "lucide-react";

export default function AdminActivities() {
  return (
    <div className="page-container">
      <header className="header-nav" style={{ borderRadius: 'var(--radius)', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link href="/admin" className="btn btn-secondary" style={{ padding: '0.5rem' }}>
            <ArrowLeft size={20} />
          </Link>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Manage Activities</h1>
        </div>
        <Link href="/admin/activities/create" className="btn btn-primary">
          <Plus size={18} style={{ marginRight: '0.5rem' }} /> Create Activity
        </Link>
      </header>
      
      <div className="glass-panel" style={{ marginBottom: '2rem', textAlign: 'center', padding: '3rem', border: '2px dashed var(--primary)' }}>
        <FileUp size={48} style={{ color: 'var(--primary)', margin: '0 auto 1rem', opacity: 0.8 }} />
        <h2 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>AI Auto-Generate from Document</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', maxWidth: '500px', margin: '0 auto 1.5rem' }}>
          Drag and drop a PDF or text document here. Our system will read it and automatically generate quizzes, true/false questions, or match-type activities.
        </p>
        <Link href="/admin/activities/create?auto=true" className="btn btn-primary">
          Upload & Auto-Generate
        </Link>
      </div>
      
      <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', fontWeight: 600 }}>Recent Activities</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {[1, 2, 3].map(i => (
          <div key={i} className="glass-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ padding: '0.75rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '8px' }}>
                <FileText size={20} style={{ color: 'var(--primary)' }} />
              </div>
              <div>
                <h3 style={{ fontWeight: 600 }}>Chapter {i} Assessment</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Multiple Choice • 10 Questions</p>
              </div>
            </div>
            <button className="btn btn-secondary">View Results</button>
          </div>
        ))}
      </div>
    </div>
  );
}
