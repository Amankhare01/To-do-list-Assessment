"use client"

import TodoItem from "./todo-item"
import type { Todo } from "@/types/todo"

interface TodoListProps {
  todos: Todo[]
  expandedId: string | null
  onToggleDetails: (id: string) => void
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onUpdate: (id: string, updates: Partial<Todo>) => void
}

export default function TodoList({ todos, onToggle, onDelete, onUpdate, onToggleDetails, expandedId }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div style={{
        textAlign: "center", padding: "3rem 1rem",
        color: "var(--muted-foreground)",
      }}>
        <div style={{
          width: "52px", height: "52px", margin: "0 auto 1rem",
          background: "rgba(124,108,252,0.08)",
          border: "1px solid rgba(124,108,252,0.15)",
          borderRadius: "14px",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path d="M3 6h16M3 11h10M3 16h13" stroke="rgba(124,108,252,0.5)" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
        </div>
        <p style={{ margin: 0, fontSize: "0.9rem" }}>No tasks here. Add one above!</p>
      </div>
    )
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
      {todos.map((todo, i) => (
        <div key={todo.id} style={{ animationDelay: `${i * 0.04}s` }}>
          <TodoItem
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
            onUpdate={onUpdate}
            expanded={expandedId === todo.id}
            onToggleDetails={onToggleDetails}
          />
        </div>
      ))}
    </div>
  )
}
