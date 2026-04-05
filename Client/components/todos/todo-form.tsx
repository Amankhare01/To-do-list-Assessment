"use client"

import type React from "react"
import { useState } from "react"

interface TodoFormProps {
  onAddTodo: (title: string, description: string) => void
}

export default function TodoForm({ onAddTodo }: TodoFormProps) {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [isExpanded, setIsExpanded] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (title.trim()) {
      onAddTodo(title, description)
      setTitle("")
      setDescription("")
      setIsExpanded(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div style={{
        background: "var(--card)",
        border: "1px solid rgba(124,108,252,0.2)",
        borderRadius: "0.875rem",
        padding: "1rem 1.1rem",
        transition: "border-color 0.2s, box-shadow 0.2s",
        boxShadow: isExpanded ? "0 0 0 3px rgba(124,108,252,0.08), 0 4px 24px rgba(0,0,0,0.3)" : "none",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <div style={{
            width: "20px", height: "20px", flexShrink: 0,
            border: "2px solid rgba(124,108,252,0.4)",
            borderRadius: "6px",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M2 5h6M5 2v6" stroke="rgba(124,108,252,0.6)" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <input
            type="text"
            placeholder="Add a new task…"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onFocus={() => setIsExpanded(true)}
            style={{
              flex: 1, background: "transparent", border: "none", outline: "none",
              color: "var(--foreground)", fontSize: "0.95rem",
              fontFamily: "var(--font-dm-sans), sans-serif",
            }}
          />
        </div>

        {isExpanded && (
          <div className="animate-fade-up" style={{ marginTop: "0.85rem" }}>
            <textarea
              placeholder="Add a description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              style={{
                width: "100%", background: "rgba(124,108,252,0.05)",
                border: "1px solid rgba(124,108,252,0.15)",
                borderRadius: "8px", padding: "0.6rem 0.85rem",
                color: "var(--foreground)",
                fontSize: "0.875rem", resize: "none", outline: "none",
                fontFamily: "var(--font-dm-sans), sans-serif",
                transition: "border-color 0.2s",
              }}
              onFocus={(e) => { e.target.style.borderColor = "rgba(124,108,252,0.4)" }}
              onBlur={(e) => { e.target.style.borderColor = "rgba(124,108,252,0.15)" }}
            />

            <div style={{ display: "flex", gap: "0.6rem", justifyContent: "flex-end", marginTop: "0.75rem" }}>
              <button
                type="button"
                onClick={() => { setIsExpanded(false); setTitle(""); setDescription("") }}
                style={{
                  background: "transparent",
                  border: "1px solid rgba(124,108,252,0.2)",
                  color: "var(--muted-foreground)",
                  padding: "0.45rem 0.9rem",
                  borderRadius: "8px", fontSize: "0.85rem",
                  cursor: "pointer", transition: "all 0.15s",
                }}
              >Cancel</button>
              <button
                type="submit"
                disabled={!title.trim()}
                className="btn-glow"
                style={{
                  padding: "0.45rem 1rem",
                  borderRadius: "8px", fontSize: "0.85rem",
                  fontWeight: 600, cursor: title.trim() ? "pointer" : "not-allowed",
                  opacity: title.trim() ? 1 : 0.5,
                }}
              >Add Task</button>
            </div>
          </div>
        )}
      </div>
    </form>
  )
}
