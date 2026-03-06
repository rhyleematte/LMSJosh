"use client";

import { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";
import { Camera, CheckCircle, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function RegisterFacePage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const [isModelLoaded, setIsModelLoaded] = useState(false);
  const [status, setStatus] = useState<"loading" | "ready" | "scanning" | "success" | "error">("loading");
  const [message, setMessage] = useState("Loading face detection models...");
  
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
        setMessage("Models loaded. Please allow camera access to register your face.");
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
        setMessage("Camera access denied. Please allow camera access in your browser.");
      }
    }
  };

  const captureFace = async () => {
    if (!videoRef.current || !isModelLoaded) return;
    
    setStatus("scanning");
    setMessage("Analyzing facial features... Please hold still.");
    
    try {
      const detection = await faceapi.detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
        .withFaceLandmarks()
        .withFaceDescriptor();
        
      if (detection) {
        const descriptor = Array.from(detection.descriptor);
        // In a real app, send descriptor to API
        console.log("Face registered:", descriptor);
        setStatus("success");
        setMessage("Face registered successfully! You can now use Face ID for attendance.");
      } else {
        setStatus("error");
        setMessage("No face detected. Please ensure your face is clearly visible.");
        setTimeout(() => {
          setStatus("ready");
          setMessage("Ready to scan. Please position your face in the frame.");
        }, 3000);
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
      setMessage("An error occurred during scanning. Please try again.");
    }
  };

  return (
    <div className="page-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
      <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '600px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', fontWeight: 700 }}>Face ID Registration</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>{message}</p>
        
        <div style={{ position: 'relative', width: '100%', aspectRatio: '4/3', backgroundColor: '#000', borderRadius: 'var(--radius)', overflow: 'hidden', marginBottom: '2rem', border: '2px solid var(--surface-border)' }}>
          <video 
            ref={videoRef} 
            autoPlay 
            muted 
            playsInline
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          {status === "scanning" && (
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(59, 130, 246, 0.2)', border: '4px solid var(--primary)', animation: 'pulse 1.5s infinite' }}></div>
          )}
          {status === "success" && (
             <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(16, 185, 129, 0.4)' }}>
                <CheckCircle size={64} style={{ color: 'white' }} />
             </div>
          )}
          {status === "error" && (
             <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(239, 68, 68, 0.4)' }}>
                <AlertCircle size={64} style={{ color: 'white' }} />
             </div>
          )}
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button 
            className="btn btn-primary" 
            onClick={captureFace} 
            disabled={status !== "ready"}
            style={{ opacity: status !== "ready" ? 0.5 : 1, width: '200px' }}
          >
            <Camera size={20} style={{ marginRight: '0.5rem' }} />
            {status === "scanning" ? "Scanning..." : "Capture Face"}
          </button>
          
          {status === "success" && (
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
