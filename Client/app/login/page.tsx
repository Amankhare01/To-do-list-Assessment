"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/context/AuthContext"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

export default function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { login } = useAuth()
  const router = useRouter()

  useEffect(() => { setMounted(true) }, [])

  async function handleLogin() {
    setIsLoading(true)
    try {
      await login(email, password)
      toast.success("Welcome back!")
      router.push("/")
    } catch (err: any) {
      toast.error("Invalid email or password")
    } finally {
      setEmail("")
      setPassword("")
      setIsLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "var(--background)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "1.5rem",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Background orbs */}
      <div style={{
        position: "absolute", top: "-15%", left: "-10%",
        width: "500px", height: "500px",
        background: "radial-gradient(circle, rgba(0,229,197,0.1) 0%, transparent 70%)",
        borderRadius: "50%", pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: "-20%", right: "-10%",
        width: "450px", height: "450px",
        background: "radial-gradient(circle, rgba(124,108,252,0.12) 0%, transparent 70%)",
        borderRadius: "50%", pointerEvents: "none",
      }} />

      <div
        className={mounted ? "animate-fade-up" : ""}
        style={{
          width: "100%", maxWidth: "420px",
          background: "rgba(16,16,26,0.8)",
          backdropFilter: "blur(24px)",
          border: "1px solid rgba(124,108,252,0.2)",
          borderRadius: "1.25rem",
          padding: "2.5rem",
          boxShadow: "0 24px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(124,108,252,0.08)",
        }}
      >
        {/* Logo mark */}
        <div style={{ marginBottom: "2rem" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "0.5rem",
            marginBottom: "1.5rem",
          }}>
            <div style={{
              width: "32px", height: "32px",
              background: "linear-gradient(135deg, #7c6cfc, #00e5c5)",
              borderRadius: "8px",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 4h12M2 8h8M2 12h10" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <span style={{
              fontFamily: "var(--font-syne), sans-serif",
              fontWeight: 700, fontSize: "1.1rem", color: "var(--foreground)",
            }}>Taskly</span>
          </div>

          <h1 style={{
            fontFamily: "var(--font-syne), sans-serif",
            fontSize: "1.75rem", fontWeight: 800,
            color: "var(--foreground)", margin: 0, lineHeight: 1.2,
          }}>Welcome back</h1>
          <p style={{ color: "var(--muted-foreground)", fontSize: "0.9rem", marginTop: "0.5rem" }}>
            Pick up right where you left off.
          </p>
        </div>

        {/* Fields */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
          <div>
            <label style={{
              display: "block", fontSize: "0.8rem", fontWeight: 600,
              color: "var(--muted-foreground)", marginBottom: "0.4rem",
              textTransform: "uppercase", letterSpacing: "0.06em",
            }}>Email</label>
            <input
              type="email"
              className="input-field"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            />
          </div>

          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.4rem" }}>
              <label style={{
                fontSize: "0.8rem", fontWeight: 600,
                color: "var(--muted-foreground)",
                textTransform: "uppercase", letterSpacing: "0.06em",
              }}>Password</label>
            </div>
            <input
              type="password"
              className="input-field"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            />
          </div>

          <button
            onClick={handleLogin}
            disabled={isLoading || !email || !password}
            className="btn-glow"
            style={{
              width: "100%", padding: "0.75rem",
              borderRadius: "var(--radius)",
              fontSize: "0.95rem", fontWeight: 600,
              cursor: isLoading ? "not-allowed" : "pointer",
              marginTop: "0.25rem",
              display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem",
            }}
          >
            {isLoading ? (
              <>
                <span style={{
                  width: "16px", height: "16px", border: "2px solid rgba(255,255,255,0.3)",
                  borderTopColor: "#fff", borderRadius: "50%",
                  animation: "spin 0.7s linear infinite",
                  display: "inline-block",
                }} />
                Signing in…
              </>
            ) : "Sign In →"}
          </button>
        </div>

        <p style={{
          marginTop: "1.5rem", textAlign: "center",
          fontSize: "0.875rem", color: "var(--muted-foreground)",
        }}>
          Don&apos;t have an account?{" "}
          <Link href="/signup" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "none" }}>
            Sign up free
          </Link>
        </p>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
