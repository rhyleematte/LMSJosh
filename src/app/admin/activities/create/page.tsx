"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Save, Plus, Wand2, RefreshCw } from "lucide-react";

function CreateActivityContent() {
  const searchParams = useSearchParams();
  const autoGenerate = searchParams.get("auto") === "true";
  
  const [title, setTitle] = useState("");
  const [type, setType] = useState("MULTIPLE_CHOICE");
  const [isGenerating, setIsGenerating] = useState(autoGenerate);
  const [questions, setQuestions] = useState<any[]>([]);

  useEffect(() => {
    if (autoGenerate) {
      setTimeout(() => {
        setTitle("Auto-Generated Document Quiz");
        setType("MULTIPLE_CHOICE");
        setQuestions([
          { q: "What is the primary function of mitochondria?", options: ["Energy production", "Protein synthesis", "Cell division", "Waste removal"], answer: 0 },
          { q: "Which of the following is NOT a fundamental force?", options: ["Gravity", "Electromagnetism", "Friction", "Strong Nuclear"], answer: 2 },
          { q: "The process of photosynthesis primarily occurs in which organelle?", options: ["Nucleus", "Ribosome", "Chloroplast", "Golgi Body"], answer: 2 },
        ]);
        setIsGenerating(false);
      }, 3000);
    } else {
      setQuestions([{ q: "", options: ["", "", "", ""], answer: 0 }]);
    }
  }, [autoGenerate]);

  const addQuestion = () => {
    setQuestions([...questions, { q: "", options: ["", "", "", ""], answer: 0 }]);
  };

  return (
    <div className="page-container">
      <header className="header-nav" style={{ borderRadius: 'var(--radius)', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link href="/admin/activities" className="btn btn-secondary" style={{ padding: '0.5rem' }}>
            <ArrowLeft size={20} />
          </Link>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Create New Activity</h1>
        </div>
        <button className="btn btn-primary" disabled={isGenerating}>
          <Save size={18} style={{ marginRight: '0.5rem' }} /> Save Activity
        </button>
      </header>

      {isGenerating ? (
        <div className="glass-panel" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
          <RefreshCw size={48} style={{ color: 'var(--primary)', marginBottom: '1.5rem', animation: 'spin 2s linear infinite', margin: '0 auto' }} />
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Analyzing Document...</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Our AI is reading your document to generate the best questions.</p>
          <style dangerouslySetInnerHTML={{__html: `@keyframes spin { 100% { transform: rotate(360deg); } }`}} />
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="glass-panel">
              <div style={{ marginBottom: '1.5rem' }}>
                <label className="input-label">Activity Title</label>
                <input 
                  type="text" 
                  className="input-field" 
                  value={title} 
                  onChange={(e) => setTitle(e.target.value)} 
                  placeholder="e.g. Chapter 4 Quiz" 
                  style={{ fontSize: '1.125rem', fontWeight: 500 }}
                />
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h3 style={{ fontSize: '1.125rem', fontWeight: 600 }}>Questions</h3>
                  {autoGenerate && (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent)', fontSize: '0.875rem', fontWeight: 500, background: 'rgba(139, 92, 246, 0.1)', padding: '0.25rem 0.75rem', borderRadius: '99px' }}>
                      <Wand2 size={14} /> AI Generated
                    </span>
                  )}
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {questions.map((q, idx) => (
                    <div key={idx} style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid var(--surface-border)' }}>
                      <label className="input-label">Question {idx + 1}</label>
                      <input 
                        type="text" 
                        className="input-field" 
                        value={q.q} 
                        onChange={(e) => {
                          const newQ = [...questions];
                          newQ[idx].q = e.target.value;
                          setQuestions(newQ);
                        }} 
                        style={{ marginBottom: '1rem' }}
                      />
                      
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        {q.options.map((opt: string, optIdx: number) => (
                          <div key={optIdx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <input 
                              type="radio" 
                              name={`answer-${idx}`} 
                              checked={q.answer === optIdx}
                              onChange={() => {
                                const newQ = [...questions];
                                newQ[idx].answer = optIdx;
                                setQuestions(newQ);
                              }}
                              style={{ width: '18px', height: '18px', accentColor: 'var(--primary)' }}
                            />
                            <input 
                              type="text" 
                              className="input-field" 
                              value={opt}
                              onChange={(e) => {
                                const newQ = [...questions];
                                newQ[idx].options[optIdx] = e.target.value;
                                setQuestions(newQ);
                              }}
                              placeholder={`Option ${optIdx + 1}`}
                              style={{ padding: '0.5rem 0.75rem' }}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                
                <button onClick={addQuestion} className="btn btn-secondary" style={{ width: '100%', marginTop: '1rem', borderStyle: 'dashed' }}>
                  <Plus size={18} style={{ marginRight: '0.5rem' }} /> Add Another Question
                </button>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.125rem', marginBottom: '1rem', fontWeight: 600 }}>Settings</h3>
              
              <div style={{ marginBottom: '1.5rem' }}>
                <label className="input-label">Activity Type</label>
                <select 
                  className="input-field" 
                  value={type} 
                  onChange={(e) => setType(e.target.value)}
                  style={{ appearance: 'none' }}
                >
                  <option value="IDENTIFICATION">Identification</option>
                  <option value="MULTIPLE_CHOICE">Multiple Choice</option>
                  <option value="MATCH">Match Type</option>
                  <option value="DRAG_DROP">Drag & Drop</option>
                  <option value="TRUE_FALSE">True or False</option>
                </select>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label className="input-label">Score Weight</label>
                <input type="number" className="input-field" defaultValue={10} />
              </div>
              
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CreateActivityPage() {
  return (
    <Suspense fallback={<div className="page-container"><h2 style={{color: 'white'}}>Loading...</h2></div>}>
      <CreateActivityContent />
    </Suspense>
  );
}
