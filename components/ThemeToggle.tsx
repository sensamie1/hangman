"use client"
import { useTheme } from "@/context/ThemeContext"

export default function ThemeToggle() {
  const { dark, toggle } = useTheme()

  return (
    <button
      onClick={toggle}
      style={{
        padding: "6px 14px",
        borderRadius: "10px",
        border: `1.5px solid ${dark ? "rgba(255,255,255,0.2)" : "rgba(37,99,235,0.25)"}`,
        background: dark ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.8)",
        color: dark ? "#E0F2FE" : "#1D4ED8",
        fontSize: "clamp(11px, 1.8vw, 13px)",
        fontWeight: "bold",
        cursor: "pointer",
        fontFamily: "Tahoma, Geneva, sans-serif",
        transition: "all 0.2s ease",
        whiteSpace: "nowrap",
      }}
    >
      {dark ? "☀️ Light" : "🌙 Dark"}
    </button>
  )
}