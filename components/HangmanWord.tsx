"use client"
import { useTheme } from "@/context/ThemeContext"

type Props = {
  word: string
  guessedLetters: string[]
  reveal: boolean
}

export default function HangmanWord({ word, guessedLetters, reveal }: Props) {
  const { dark } = useTheme()

  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "clamp(6px, 1.5vw, 12px)", padding: "0 8px" }}>
      {word.split("").map((letter, index) => {
        const isRevealed = guessedLetters.includes(letter)
        const isMissed   = reveal && !isRevealed

        return (
          <span
            key={index}
            style={{
              borderBottom: `4px solid ${
                isMissed   ? "rgba(239,68,68,0.5)"
                : isRevealed ? "#3B82F6"
                : dark       ? "rgba(147,197,253,0.3)"
                :              "rgba(37,99,235,0.3)"
              }`,
              color: isMissed
                ? "#EF4444"
                : dark ? "#E0F2FE" : "#1E3A8A",
              width:      "clamp(20px, 4.5vw, 40px)",
              fontSize:   "clamp(15px, 3vw, 28px)",
              fontWeight: "bold",
              textAlign:  "center",
              paddingBottom: "4px",
              fontFamily: "Tahoma, Geneva, sans-serif",
              transition: "border-color 0.3s ease, color 0.3s ease",
            }}
          >
            {isRevealed || reveal ? letter : "\u00A0"}
          </span>
        )
      })}
    </div>
  )
}