import Link from 'next/link';
import { ArrowLeft, Clock, FileText, CheckCircle2 } from 'lucide-react';

export default function StudentActivities() {
  const activities = [
    { id: '1', title: 'Chapter 1: Intro to Physics', type: 'MULTIPLE_CHOICE', due: 'Tomorrow', status: 'PENDING', score: null },
    { id: '2', title: 'Cell Biology Identification', type: 'IDENTIFICATION', due: 'Next Week', status: 'PENDING', score: null },
    { id: '3', title: 'Basic Math Assessment', type: 'TRUE_FALSE', due: 'Past Due', status: 'COMPLETED', score: '9/10' },
  ];

  return (
    <div className="page-container">
      <header className="header-nav" style={{ borderRadius: 'var(--radius)', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link href="/student" className="btn btn-secondary" style={{ padding: '0.5rem' }}>
            <ArrowLeft size={20} />
          </Link>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 600 }}>My Activities</h1>
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {activities.map(a => (
          <div key={a.id} className="glass-panel" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div style={{ padding: '0.75rem', background: a.status === 'COMPLETED' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(59, 130, 246, 0.1)', borderRadius: '8px' }}>
                {a.status === 'COMPLETED' ? <CheckCircle2 size={24} style={{ color: 'var(--success)' }} /> : <FileText size={24} style={{ color: 'var(--primary)' }} />}
              </div>
              {a.status === 'COMPLETED' && (
                <span style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--success)' }}>{a.score}</span>
              )}
            </div>
            
            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>{a.title}</h3>
            <div style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
              <Clock size={16} /> Due: {a.due}
            </div>
            
            <div style={{ marginTop: 'auto' }}>
              {a.status === 'COMPLETED' ? (
                <button className="btn btn-secondary" style={{ width: '100%' }} disabled>Completed</button>
              ) : (
                <Link href={`/student/activities/${a.id}`} className="btn btn-primary" style={{ width: '100%' }}>
                  Start Activity
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
