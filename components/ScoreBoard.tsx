"use client"
import { useTheme } from "@/context/ThemeContext"

type Props = {
  wins: number
  losses: number
}

export default function ScoreBoard({ wins, losses }: Props) {
  const { dark } = useTheme()

  return (
    <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
      <div style={{
        display: "flex", alignItems: "center", gap: "5px",
        background: dark ? "rgba(59,130,246,0.12)" : "rgba(59,130,246,0.08)",
        border:     `1px solid ${dark ? "rgba(59,130,246,0.3)" : "rgba(59,130,246,0.2)"}`,
        borderRadius: "20px",
        padding: "4px 12px",
      }}>
        <span style={{ fontSize: "12px" }}>🏆</span>
        <span style={{ fontSize: "12px", color: dark ? "#93C5FD" : "#1D4ED8", letterSpacing: "1px" }}>
          {wins}
        </span>
      </div>

      <div style={{
        display: "flex", alignItems: "center", gap: "5px",
        background: dark ? "rgba(239,68,68,0.1)" : "rgba(239,68,68,0.06)",
        border:     `1px solid ${dark ? "rgba(239,68,68,0.3)" : "rgba(239,68,68,0.18)"}`,
        borderRadius: "20px",
        padding: "4px 12px",
      }}>
        <span style={{ fontSize: "12px" }}>💀</span>
        <span style={{ fontSize: "12px", color: "#EF4444", letterSpacing: "1px" }}>
          {losses}
        </span>
      </div>
    </div>
  )
}