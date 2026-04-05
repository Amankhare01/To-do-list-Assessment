"use client"

import { useState } from "react"
import type { Todo } from "@/types/todo"

interface TodoItemProps {
  todo: Todo
  expanded: boolean
  onToggleDetails: (id: string) => void
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onUpdate: (id: string, updates: Partial<Todo>) => void
}

export default function TodoItem({
  todo, expanded, onToggleDetails, onToggle, onDelete, onUpdate,
}: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(todo.title)
  const [editDescription, setEditDescription] = useState(todo.description)
  const [isSaving, setIsSaving] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const isDone = todo.status === "COMPLETED"

  const handleSaveEdit = async () => {
    if (!editTitle.trim()) return
    setIsSaving(true)
    await onUpdate(todo.id, { title: editTitle, description: editDescription })
    setIsEditing(false)
    setIsSaving(false)
  }

  const handleDelete = async () => {
    setIsDeleting(true)
    try { await onDelete(todo.id) } finally { setIsDeleting(false) }
  }

  if (isEditing) {
    return (
      <div className="animate-fade-in" style={{
        background: "var(--card)",
        border: "1px solid rgba(124,108,252,0.35)",
        borderRadius: "0.875rem", padding: "1rem 1.1rem",
        boxShadow: "0 0 0 3px rgba(124,108,252,0.08)",
      }}>
        <input
          type="text"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          style={{
            width: "100%", background: "rgba(124,108,252,0.07)",
            border: "1px solid rgba(124,108,252,0.25)",
            borderRadius: "8px", padding: "0.55rem 0.85rem",
            color: "var(--foreground)", fontSize: "0.95rem",
            fontWeight: 500, outline: "none",
            fontFamily: "var(--font-dm-sans), sans-serif",
          }}
        />
        <textarea
          value={editDescription || ""}
          onChange={(e) => setEditDescription(e.target.value)}
          rows={2}
          placeholder="Description (optional)"
          style={{
            width: "100%", background: "rgba(124,108,252,0.05)",
            border: "1px solid rgba(124,108,252,0.15)",
            borderRadius: "8px", padding: "0.55rem 0.85rem",
            color: "var(--foreground)", fontSize: "0.875rem",
            resize: "none", outline: "none", marginTop: "0.6rem",
            fontFamily: "var(--font-dm-sans), sans-serif",
          }}
        />
        <div style={{ display: "flex", gap: "0.6rem", justifyContent: "flex-end", marginTop: "0.7rem" }}>
          <button
            onClick={() => { setEditTitle(todo.title); setEditDescription(todo.description); setIsEditing(false) }}
            style={{
              background: "transparent", border: "1px solid rgba(124,108,252,0.2)",
              color: "var(--muted-foreground)", padding: "0.4rem 0.85rem",
              borderRadius: "8px", fontSize: "0.85rem", cursor: "pointer",
            }}
          >Cancel</button>
          <button
            onClick={handleSaveEdit}
            disabled={isSaving}
            className="btn-glow"
            style={{
              padding: "0.4rem 0.85rem", borderRadius: "8px",
              fontSize: "0.85rem", fontWeight: 600,
              display: "flex", alignItems: "center", gap: "0.4rem",
            }}
          >
            {isSaving ? (
              <>
                <span style={{
                  width: "12px", height: "12px",
                  border: "2px solid rgba(255,255,255,0.3)",
                  borderTopColor: "#fff", borderRadius: "50%",
                  animation: "spin 0.7s linear infinite", display: "inline-block",
                }}/>
                Saving
              </>
            ) : "Save"}
          </button>
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    )
  }

  return (
    <div
      className="animate-fade-in"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        background: "var(--card)",
        border: `1px solid ${isDone ? "rgba(0,229,197,0.15)" : isHovered ? "rgba(124,108,252,0.35)" : "rgba(124,108,252,0.14)"}`,
        borderRadius: "0.875rem", padding: "0.9rem 1.1rem",
        transition: "border-color 0.2s, box-shadow 0.2s",
        boxShadow: isHovered ? "0 4px 20px rgba(124,108,252,0.08)" : "none",
        opacity: isDone ? 0.75 : 1,
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
        {/* Checkbox */}
        <button
          onClick={() => onToggle(todo.id)}
          style={{
            width: "20px", height: "20px", flexShrink: 0, marginTop: "2px",
            border: `2px solid ${isDone ? "#00e5c5" : "rgba(124,108,252,0.4)"}`,
            borderRadius: "6px", background: isDone ? "rgba(0,229,197,0.15)" : "transparent",
            cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
            transition: "all 0.2s",
          }}
        >
          {isDone && (
            <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
              <path d="M1 4L3.5 6.5L9 1" stroke="#00e5c5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </button>

        {/* Content */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{
            margin: 0, fontWeight: 500, fontSize: "0.95rem",
            color: isDone ? "var(--muted-foreground)" : "var(--foreground)",
            textDecoration: isDone ? "line-through" : "none",
            transition: "all 0.2s",
          }}>{todo.title}</p>
          {todo.description && (
            <p style={{
              margin: "0.25rem 0 0", fontSize: "0.82rem",
              color: "var(--muted-foreground)",
              opacity: isDone ? 0.6 : 1,
            }}>{todo.description}</p>
          )}
          {expanded && (
            <div className="animate-fade-in" style={{
              marginTop: "0.6rem", padding: "0.6rem 0.75rem",
              background: "rgba(124,108,252,0.06)",
              borderRadius: "8px", fontSize: "0.8rem",
              color: "var(--muted-foreground)",
              borderLeft: "2px solid rgba(124,108,252,0.3)",
            }}>
              <p style={{ margin: 0 }}>
                <span style={{ color: "var(--primary)", fontWeight: 600 }}>Status: </span>
                {todo.status}
              </p>
              <p style={{ margin: "0.25rem 0 0" }}>
                <span style={{ color: "var(--primary)", fontWeight: 600 }}>Created: </span>
                {new Date(todo.createdAt).toLocaleString()}
              </p>
            </div>
          )}
        </div>

        {/* Actions */}
        <div style={{
          display: "flex", alignItems: "center", gap: "0.3rem",
          opacity: isHovered ? 1 : 0, transition: "opacity 0.2s",
        }}>
          {!isDone && (
            <button
              onClick={() => setIsEditing(true)}
              title="Edit"
              style={{
                background: "rgba(124,108,252,0.1)", border: "none",
                color: "var(--primary)", width: "30px", height: "30px",
                borderRadius: "7px", cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                transition: "background 0.15s",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(124,108,252,0.2)" }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(124,108,252,0.1)" }}
            >
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                <path d="M9 1.5l2.5 2.5L4 11.5H1.5V9L9 1.5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
              </svg>
            </button>
          )}
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            title="Delete"
            style={{
              background: "rgba(255,77,106,0.1)", border: "none",
              color: "#ff4d6a", width: "30px", height: "30px",
              borderRadius: "7px", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "background 0.15s",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,77,106,0.2)" }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,77,106,0.1)" }}
          >
            {isDeleting ? (
              <span style={{
                width: "11px", height: "11px",
                border: "1.5px solid rgba(255,77,106,0.4)",
                borderTopColor: "#ff4d6a", borderRadius: "50%",
                animation: "spin 0.7s linear infinite", display: "inline-block",
              }}/>
            ) : (
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none">
                <path d="M1 3h10M4 3V1.5h4V3M5 6v4M7 6v4M2 3l.7 8.5h6.6L10 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </button>
        </div>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
