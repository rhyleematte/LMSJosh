"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, MonitorPlay, Users } from "lucide-react";
import io, { Socket } from "socket.io-client";

export default function StudentPresentationView() {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isPresenting, setIsPresenting] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    { title: "Introduction to Physics", content: "Physics is the natural science that studies matter, its fundamental constituents, its motion and behavior through space and time." },
    { title: "Classical Mechanics", content: "Classical mechanics is a physical theory describing the motion of macroscopic objects, from projectiles to parts of machinery, and astronomical objects." },
    { title: "Quantum Physics", content: "Quantum mechanics is a fundamental theory in physics that provides a description of the physical properties of nature at the scale of atoms and subatomic particles." },
  ];

  useEffect(() => {
    const newSocket = io();
    setSocket(newSocket);

    newSocket.on("presentation_state", (state: any) => {
      setIsPresenting(state.isPresenting);
      setCurrentSlide(state.currentSlide);
    });

    return () => {
      newSocket.close();
    };
  }, []);

  return (
    <div className="page-container" style={{ maxWidth: '1000px' }}>
      <header className="header-nav" style={{ borderRadius: 'var(--radius)', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link href="/student" className="btn btn-secondary" style={{ padding: '0.5rem' }}>
            <ArrowLeft size={20} />
          </Link>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Live Class</h1>
        </div>
        
        {isPresenting ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--success)', fontWeight: 500, background: 'rgba(16, 185, 129, 0.1)', padding: '0.5rem 1rem', borderRadius: '99px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--success)', animation: 'pulse 2s infinite' }}></div>
            LIVE SESSION IN PROGRESS
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontWeight: 500, background: 'rgba(255, 255, 255, 0.05)', padding: '0.5rem 1rem', borderRadius: '99px' }}>
            WAITING FOR TEACHER
          </div>
        )}
      </header>

      {isPresenting ? (
        <div className="glass-panel animate-fade-in" style={{ aspectRatio: '16/9', display: 'flex', flexDirection: 'column', padding: '3rem', position: 'relative', overflow: 'hidden', boxShadow: '0 0 40px rgba(59, 130, 246, 0.2)', border: '1px solid rgba(59, 130, 246, 0.5)' }}>
          <h2 style={{ fontSize: '3.5rem', fontWeight: 700, marginBottom: '2rem', background: 'linear-gradient(to right, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {slides[currentSlide]?.title}
          </h2>
          <p style={{ fontSize: '1.75rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            {slides[currentSlide]?.content}
          </p>
          
          <div style={{ position: 'absolute', bottom: '2rem', right: '3rem', fontSize: '1.25rem', color: 'rgba(255,255,255,0.3)', fontWeight: 600 }}>
            {currentSlide + 1} / {slides.length}
          </div>
        </div>
      ) : (
        <div className="glass-panel" style={{ aspectRatio: '16/9', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
          <MonitorPlay size={64} style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', opacity: 0.5 }} />
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem', fontWeight: 600 }}>No Active Presentation</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', maxWidth: '500px' }}>
            Your teacher hasn't started the live class yet. The presentation will automatically appear here once it begins.
          </p>
        </div>
      )}
      
      <style dangerouslySetInnerHTML={{__html: `@keyframes pulse { 0% { opacity: 1; } 50% { opacity: 0.5; } 100% { opacity: 1; } }`}} />
    </div>
  );
}
