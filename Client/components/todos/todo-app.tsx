"use client"

import { useState, useEffect } from "react"
import TodoList from "./todo-list"
import TodoForm from "./todo-form"
import TodoHeader from "./todo-header"
import type { Todo } from "@/types/todo"
import { createTodoApi } from "@/lib/todo.api"
import { useAuth } from "@/context/AuthContext"
import { toast } from "sonner"

interface TodoAppProps {
  onLogout: () => void
}
export interface TodosResponse {
  tasks: Todo[]
}

type Filter = "all" | "active" | "completed"

export default function TodoApp({ onLogout }: TodoAppProps) {
  const [todos, setTodos] = useState<Todo[]>([])
  const [filter, setFilter] = useState<Filter>("all")
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [createLoading, setCreateLoading] = useState(false)
  const { accessToken, authFetch } = useAuth()
  const todoApi = createTodoApi(authFetch)

  useEffect(() => {
    if (!accessToken) return
    async function loadTodos() {
      try {
        const data = await todoApi.getAll()
        setTodos(data.tasks)
      } catch (err) {
        console.error("Error loading todos", err)
      } finally {
        setLoading(false)
      }
    }
    loadTodos()
  }, [accessToken])

  const addTodo = async (title: string, description: string) => {
    setCreateLoading(true)
    try {
      const created = await todoApi.create(title, description)
      toast.success("Task created")
      setTodos((prev) => [created, ...prev])
    } catch (err) {
      toast.error("Failed to create task")
    } finally {
      setCreateLoading(false)
    }
  }

  const updateTodo = async (id: string, updates: Partial<Todo>) => {
    const updated = await todoApi.update(id, updates)
    toast.success("Task updated")
    setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)))
  }

  const deleteTodo = async (id: string) => {
    await todoApi.delete(id)
    setTodos((prev) => prev.filter((t) => t.id !== id))
    toast.success("Task deleted")
  }

  const toggleComplete = async (id: string) => {
    const updated = await todoApi.toggle(id)
    setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)))
  }

  const filteredTodos = todos.filter((t) => {
    if (filter === "active") return t.status === "PENDING"
    if (filter === "completed") return t.status === "COMPLETED"
    return true
  })

  const completedCount = todos.filter((t) => t.status === "COMPLETED").length
  const activeCount = todos.length - completedCount

  const filterConfig: { key: Filter; label: string; color: string; bg: string }[] = [
    { key: "all", label: "All", color: "#7c6cfc", bg: "rgba(124,108,252,0.15)" },
    { key: "active", label: "Active", color: "#60a5fa", bg: "rgba(96,165,250,0.15)" },
    { key: "completed", label: "Done", color: "#00e5c5", bg: "rgba(0,229,197,0.15)" },
  ]

  return (
    <div style={{ minHeight: "100vh", background: "var(--background)" }}>
      <TodoHeader onLogout={onLogout} />

      {/* Background decoration */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
        <div style={{
          position: "absolute", top: "10%", right: "-5%",
          width: "400px", height: "400px",
          background: "radial-gradient(circle, rgba(124,108,252,0.07) 0%, transparent 70%)",
          borderRadius: "50%",
        }} />
        <div style={{
          position: "absolute", bottom: "5%", left: "-5%",
          width: "350px", height: "350px",
          background: "radial-gradient(circle, rgba(0,229,197,0.06) 0%, transparent 70%)",
          borderRadius: "50%",
        }} />
      </div>

      <main style={{ position: "relative", zIndex: 1, maxWidth: "720px", margin: "0 auto", padding: "2rem 1.25rem" }}>
        {/* Page heading */}
        <div className="animate-fade-up" style={{ marginBottom: "1.75rem" }}>
          <h2 style={{
            fontFamily: "var(--font-syne), sans-serif",
            fontSize: "1.65rem", fontWeight: 800,
            margin: 0, color: "var(--foreground)",
          }}>
            My Tasks
          </h2>
          <p style={{ color: "var(--muted-foreground)", fontSize: "0.875rem", marginTop: "0.3rem" }}>
            {todos.length === 0
              ? "You're all clear — add your first task below"
              : `${activeCount} active · ${completedCount} completed`}
          </p>
        </div>

        {/* Stats row */}
        {todos.length > 0 && (
          <div className="animate-fade-up" style={{
            display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
            gap: "0.65rem", marginBottom: "1.5rem",
          }}>
            {[
              { label: "Total", value: todos.length, color: "#7c6cfc" },
              { label: "Active", value: activeCount, color: "#60a5fa" },
              { label: "Done", value: completedCount, color: "#00e5c5" },
            ].map((stat) => (
              <div key={stat.label} style={{
                background: "var(--card)",
                border: "1px solid rgba(124,108,252,0.12)",
                borderRadius: "10px", padding: "0.75rem 0.9rem",
                textAlign: "center",
              }}>
                <p style={{ margin: 0, fontSize: "1.4rem", fontWeight: 700, color: stat.color, fontFamily: "var(--font-syne), sans-serif" }}>
                  {stat.value}
                </p>
                <p style={{ margin: "0.1rem 0 0", fontSize: "0.75rem", color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Create task */}
        <div className="animate-fade-up" style={{ marginBottom: "1.5rem" }}>
          {createLoading ? (
            <div style={{
              background: "var(--card)", border: "1px solid rgba(124,108,252,0.2)",
              borderRadius: "0.875rem", padding: "1rem 1.1rem",
              display: "flex", alignItems: "center", gap: "0.75rem",
              color: "var(--muted-foreground)", fontSize: "0.9rem",
            }}>
              <span style={{
                width: "16px", height: "16px",
                border: "2px solid rgba(124,108,252,0.3)",
                borderTopColor: "#7c6cfc", borderRadius: "50%",
                animation: "spin 0.7s linear infinite", display: "inline-block", flexShrink: 0,
              }}/>
              Creating task…
            </div>
          ) : (
            <TodoForm onAddTodo={addTodo} />
          )}
        </div>

        {/* Filter tabs + list */}
        {todos.length > 0 && (
          <div className="animate-fade-up">
            <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem", flexWrap: "wrap" }}>
              {filterConfig.map(({ key, label, color, bg }) => (
                <button
                  key={key}
                  onClick={() => setFilter(key)}
                  style={{
                    padding: "0.4rem 0.9rem",
                    borderRadius: "20px",
                    fontSize: "0.82rem", fontWeight: 600,
                    cursor: "pointer", transition: "all 0.2s",
                    border: filter === key ? `1px solid ${color}` : "1px solid rgba(124,108,252,0.15)",
                    background: filter === key ? bg : "transparent",
                    color: filter === key ? color : "var(--muted-foreground)",
                  }}
                >
                  {label}
                </button>
              ))}
            </div>

            {loading ? (
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {[1,2,3].map((i) => (
                  <div key={i} style={{
                    background: "var(--card)", border: "1px solid rgba(124,108,252,0.1)",
                    borderRadius: "0.875rem", padding: "0.9rem 1.1rem", height: "60px",
                    animation: "pulse 1.5s ease-in-out infinite",
                    animationDelay: `${i * 0.1}s`,
                  }}/>
                ))}
              </div>
            ) : (
              <TodoList
                expandedId={expandedId}
                onToggleDetails={(id) => setExpandedId((prev) => prev === id ? null : id)}
                todos={filteredTodos}
                onToggle={toggleComplete}
                onDelete={deleteTodo}
                onUpdate={updateTodo}
              />
            )}
          </div>
        )}
      </main>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } } @keyframes pulse { 0%,100%{opacity:0.5} 50%{opacity:1} }`}</style>
    </div>
  )
}
