"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Play, Square, ChevronLeft, ChevronRight, Users } from "lucide-react";
import io, { Socket } from "socket.io-client";

export default function PresenterView() {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isPresenting, setIsPresenting] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [connectedUsers, setConnectedUsers] = useState(1);

  const slides = [
    { title: "Introduction to Physics", content: "Physics is the natural science that studies matter, its fundamental constituents, its motion and behavior through space and time." },
    { title: "Classical Mechanics", content: "Classical mechanics is a physical theory describing the motion of macroscopic objects, from projectiles to parts of machinery, and astronomical objects." },
    { title: "Quantum Physics", content: "Quantum mechanics is a fundamental theory in physics that provides a description of the physical properties of nature at the scale of atoms and subatomic particles." },
  ];

  useEffect(() => {
    // Connect to WebSockets
    const newSocket = io();
    setSocket(newSocket);

    newSocket.on("presentation_state", (state: any) => {
      setIsPresenting(state.isPresenting);
      setCurrentSlide(state.currentSlide);
    });
    
    // In a real app we'd track specific connections
    const interval = setInterval(() => {
       if (isPresenting) {
         setConnectedUsers(prev => Math.min(prev + (Math.random() > 0.5 ? 1 : 0), 25));
       }
    }, 3000);

    return () => {
      newSocket.close();
      clearInterval(interval);
    };
  }, [isPresenting]);

  const togglePresentation = () => {
    if (socket) {
      if (isPresenting) {
        socket.emit("stop_presentation");
      } else {
        socket.emit("start_presentation");
      }
    }
  };

  const changeSlide = (index: number) => {
    if (socket && isPresenting) {
      const newIndex = Math.max(0, Math.min(index, slides.length - 1));
      socket.emit("change_slide", newIndex);
    } else {
      setCurrentSlide(Math.max(0, Math.min(index, slides.length - 1)));
    }
  };

  return (
    <div className="page-container" style={{ maxWidth: '1000px' }}>
      <header className="header-nav" style={{ borderRadius: 'var(--radius)', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link href="/admin" className="btn btn-secondary" style={{ padding: '0.5rem' }}>
            <ArrowLeft size={20} />
          </Link>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Live Presentation Central</h1>
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          {isPresenting && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--success)', fontWeight: 500, background: 'rgba(16, 185, 129, 0.1)', padding: '0.5rem 1rem', borderRadius: '99px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--success)', animation: 'pulse 2s infinite' }}></div>
              LIVE
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginLeft: '0.5rem', color: 'var(--text-secondary)' }}>
                <Users size={14} /> {connectedUsers}
              </span>
            </div>
          )}
          <button 
            onClick={togglePresentation}
            className="btn"
            style={{ 
              background: isPresenting ? 'rgba(239, 68, 68, 0.2)' : 'var(--primary)',
              color: isPresenting ? 'var(--danger)' : 'white',
              border: isPresenting ? '1px solid var(--danger)' : 'none'
            }}
          >
            {isPresenting ? <Square size={16} fill="currentColor" style={{ marginRight: '0.5rem' }} /> : <Play size={16} fill="currentColor" style={{ marginRight: '0.5rem' }} />}
            {isPresenting ? "Stop Broadcast" : "Start Live Session"}
          </button>
        </div>
      </header>

      <div style={{ display: 'flex', gap: '2rem' }}>
        <div style={{ flex: 1 }}>
          <div className="glass-panel" style={{ aspectRatio: '16/9', display: 'flex', flexDirection: 'column', padding: '3rem', position: 'relative', overflow: 'hidden' }}>
            <h2 style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '2rem', background: 'linear-gradient(to right, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              {slides[currentSlide].title}
            </h2>
            <p style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              {slides[currentSlide].content}
            </p>
            
            <div style={{ position: 'absolute', bottom: '2rem', right: '3rem', fontSize: '1.25rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
              {currentSlide + 1} / {slides.length}
            </div>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2rem' }}>
            <button 
              className="btn btn-secondary" 
              onClick={() => changeSlide(currentSlide - 1)}
              disabled={currentSlide === 0}
            >
              <ChevronLeft size={24} /> Previous Slide
            </button>
            <button 
              className="btn btn-primary" 
              onClick={() => changeSlide(currentSlide + 1)}
              disabled={currentSlide === slides.length - 1}
            >
              Next Slide <ChevronRight size={24} />
            </button>
          </div>
        </div>
        
        <div style={{ width: '250px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
           <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Slide Previews</h3>
           {slides.map((s, idx) => (
             <div 
               key={idx} 
               onClick={() => changeSlide(idx)}
               style={{ 
                 padding: '1rem', 
                 background: currentSlide === idx ? 'rgba(59, 130, 246, 0.2)' : 'var(--surface)',
                 border: `2px solid ${currentSlide === idx ? 'var(--primary)' : 'var(--surface-border)'}`,
                 borderRadius: '8px',
                 cursor: 'pointer',
                 transition: 'all 0.2s',
               }}
             >
               <div style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Slide {idx + 1}</div>
               <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.title}</div>
             </div>
           ))}
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html: `@keyframes pulse { 0% { opacity: 1; } 50% { opacity: 0.5; } 100% { opacity: 1; } }`}} />
    </div>
  );
}
