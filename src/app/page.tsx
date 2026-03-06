import Link from "next/link";
import { BookOpen } from "lucide-react";

export default function Home() {
  return (
    <div className="page-container" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "100vh", textAlign: "center" }}>
      <div className="glass-panel animate-fade-in" style={{ maxWidth: "600px", width: "100%" }}>
        <BookOpen size={48} style={{ color: "var(--primary)", marginBottom: "1rem" }} />
        <h1 style={{ fontSize: "2.5rem", marginBottom: "1rem", fontWeight: 700 }}>
          Welcome to <span style={{ background: "linear-gradient(to right, var(--primary), var(--accent))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Ignite LMS</span>
        </h1>
        <p style={{ color: "var(--text-secondary)", marginBottom: "2rem", fontSize: "1.125rem" }}>
          The next-generation learning management system with Face ID attendance, powerful activity creation, and live presentations.
        </p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
          <Link href="/login" className="btn btn-primary">
            Sign In to LMS
          </Link>
          <Link href="/student/register-face" className="btn btn-secondary">
            Register Face ID
          </Link>
        </div>
      </div>
    </div>
  );
}
