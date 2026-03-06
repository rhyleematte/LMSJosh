"use client";

import { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";
import { Camera, CheckCircle, AlertCircle, Clock } from "lucide-react";
import Link from "next/link";

export default function StudentAttendancePage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  
  const [isModelLoaded, setIsModelLoaded] = useState(false);
  const [status, setStatus] = useState<"loading" | "ready" | "scanning" | "success" | "error">("loading");
  const [message, setMessage] = useState("Loading face detection models...");
  const [attendanceTime, setAttendanceTime] = useState<string | null>(null);
  
  useEffect(() => {
    const loadModels = async () => {
      try {
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri('/models'),
          faceapi.nets.faceLandmark68Net.loadFromUri('/models'),
          faceapi.nets.faceRecognitionNet.loadFromUri('/models')
        ]);
        setIsModelLoaded(true);
        setStatus("ready");
        setMessage("Models loaded. Ready for attendance check-in.");
        startCamera();
      } catch (err) {
        console.error("Error loading models", err);
        setStatus("error");
        setMessage("Failed to load facial recognition models.");
      }
    };
    loadModels();
    
    return () => {
      // Cleanup camera on unmount
      if (videoRef.current && videoRef.current.srcObject) {
         const stream = videoRef.current.srcObject as MediaStream;
         stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err: any) {
      console.error(err);
      setStatus("error");
      if (err.name === "NotReadableError") {
        setMessage("Camera is currently in use by another application. Please close it and try again.");
      } else {
        setMessage("Camera access denied.");
      }
    }
  };

  const checkAttendance = async () => {
    if (!videoRef.current || !isModelLoaded) return;
    
    setStatus("scanning");
    setMessage("Verifying identity...");
    
    try {
      const detection = await faceapi.detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
        .withFaceLandmarks()
        .withFaceDescriptor();
        
      if (detection) {
        // Mock API call
        setTimeout(() => {
          setStatus("success");
          setMessage("Identity verified. Attendance marked as PRESENT.");
          setAttendanceTime(new Date().toLocaleTimeString());
        }, 1500);
      } else {
        setStatus("error");
        setMessage("Face not detected. Please align your face in the camera.");
        setTimeout(() => {
          setStatus("ready");
          setMessage("Ready for attendance check-in.");
        }, 3000);
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
      setMessage("Verification failed. Please try again.");
    }
  };

  return (
    <div className="page-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
      <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '600px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', fontWeight: 700 }}>Daily Check-in</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>{message}</p>
        
        <div style={{ position: 'relative', width: '100%', aspectRatio: '4/3', backgroundColor: '#000', borderRadius: 'var(--radius)', overflow: 'hidden', marginBottom: '2rem', border: '2px solid var(--surface-border)' }}>
          <video 
            ref={videoRef} 
            autoPlay 
            muted 
            playsInline
            style={{ width: '100%', height: '100%', objectFit: 'cover', filter: status === 'success' ? 'blur(4px)' : 'none', transition: 'filter 0.5s ease' }}
          />
          {status === "scanning" && (
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(59, 130, 246, 0.2)', border: '4px solid var(--primary)', animation: 'pulse 1.5s infinite' }}></div>
          )}
          {status === "success" && (
             <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'rgba(16, 185, 129, 0.8)' }}>
                <CheckCircle size={64} style={{ color: 'white', marginBottom: '1rem' }} />
                <div style={{ color: 'white', fontSize: '1.25rem', fontWeight: 600 }}>PRESENT</div>
                <div style={{ color: 'rgba(255,255,255,0.8)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                  <Clock size={16} /> {attendanceTime}
                </div>
             </div>
          )}
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          {status !== "success" ? (
            <button 
              className="btn btn-primary" 
              onClick={checkAttendance} 
              disabled={status !== "ready"}
              style={{ opacity: status !== "ready" ? 0.5 : 1, width: '200px' }}
            >
              <Camera size={20} style={{ marginRight: '0.5rem' }} />
              {status === "scanning" ? "Verifying..." : "Verify Identity"}
            </button>
          ) : (
            <Link href="/student" className="btn btn-secondary">
              Return to Dashboard
            </Link>
          )}
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes pulse {
          0% { box-shadow: inset 0 0 0 0 rgba(59, 130, 246, 0.7); }
          50% { box-shadow: inset 0 0 0 20px rgba(59, 130, 246, 0); }
          100% { box-shadow: inset 0 0 0 0 rgba(59, 130, 246, 0); }
        }
      `}} />
    </div>
  );
}
