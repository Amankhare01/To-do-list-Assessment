"use client"

interface TodoHeaderProps {
  onLogout: () => void
}

export default function TodoHeader({ onLogout }: TodoHeaderProps) {
  return (
    <header style={{
      borderBottom: "1px solid rgba(124,108,252,0.15)",
      background: "rgba(8,8,15,0.85)",
      backdropFilter: "blur(20px)",
      position: "sticky", top: 0, zIndex: 50,
    }}>
      <div style={{
        maxWidth: "720px", margin: "0 auto",
        padding: "0 1.25rem",
        height: "60px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <div style={{
            width: "28px", height: "28px",
            background: "linear-gradient(135deg, #7c6cfc, #00e5c5)",
            borderRadius: "7px",
            display: "flex", alignItems: "center", justifyContent: "center",
            flexShrink: 0,
          }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1.5 3.5h11M1.5 7h7M1.5 10.5h9" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          </div>
          <span style={{
            fontFamily: "var(--font-syne), sans-serif",
            fontWeight: 700, fontSize: "1.05rem",
            color: "var(--foreground)",
          }}>Taskly</span>
        </div>

        {/* Logout */}
        <button
          onClick={onLogout}
          style={{
            background: "rgba(255,77,106,0.1)",
            border: "1px solid rgba(255,77,106,0.2)",
            color: "#ff4d6a",
            padding: "0.4rem 1rem",
            borderRadius: "8px",
            fontSize: "0.82rem",
            fontWeight: 600,
            cursor: "pointer",
            transition: "all 0.2s ease",
            letterSpacing: "0.02em",
          }}
          onMouseEnter={(e) => {
            (e.target as HTMLButtonElement).style.background = "rgba(255,77,106,0.2)"
            ;(e.target as HTMLButtonElement).style.borderColor = "rgba(255,77,106,0.4)"
          }}
          onMouseLeave={(e) => {
            (e.target as HTMLButtonElement).style.background = "rgba(255,77,106,0.1)"
            ;(e.target as HTMLButtonElement).style.borderColor = "rgba(255,77,106,0.2)"
          }}
        >
          Log out
        </button>
      </div>
    </header>
  )
}
