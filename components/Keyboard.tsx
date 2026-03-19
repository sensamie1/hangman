"use client"
import { useTheme } from "@/context/ThemeContext"

type Props = {
  guessedLetters: string[]
  addLetter: (letter: string) => void
  disabled: boolean
  word: string
}

const ROWS = [
  ["Q","W","E","R","T","Y","U","I","O","P"],
  ["A","S","D","F","G","H","J","K","L"],
  ["Z","X","C","V","B","N","M"],
]

export default function Keyboard({ guessedLetters, addLetter, disabled, word }: Props) {
  const { dark } = useTheme()

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "clamp(4px, 1vh, 8px)" }}>
      {ROWS.map((row, ri) => (
        <div key={ri} style={{ display: "flex", gap: "clamp(3px, 0.6vw, 7px)" }}>
          {row.map(key => {
            const isGuessed  = guessedLetters.includes(key)
            const isCorrect  = isGuessed && word.includes(key)
            const isWrong    = isGuessed && !word.includes(key)

            return (
              <button
                key={key}
                disabled={isGuessed || disabled}
                onClick={() => addLetter(key)}
                style={{
                  width:        "clamp(28px, 4.5vw, 54px)",
                  height:       "clamp(34px, 5.5vh, 58px)",
                  fontSize:     "clamp(11px, 1.4vw, 17px)",
                  fontWeight:   "bold",
                  fontFamily:   "Tahoma, Geneva, sans-serif",
                  borderRadius: "8px",
                  cursor:       isGuessed || disabled ? "default" : "pointer",
                  transition:   "all 0.12s ease",
                  border: isCorrect ? "2px solid #3B82F6"
                        : isWrong   ? "2px solid rgba(239,68,68,0.3)"
                        : dark      ? "2px solid rgba(147,197,253,0.2)"
                        :             "2px solid rgba(37,99,235,0.22)",
                  background: isCorrect ? "rgba(59,130,246,0.25)"
                            : isWrong   ? "rgba(239,68,68,0.07)"
                            : dark      ? "rgba(255,255,255,0.07)"
                            :             "rgba(255,255,255,0.85)",
                  color: isCorrect ? "#3B82F6"
                       : isWrong   ? "rgba(239,68,68,0.45)"
                       : dark      ? "#93C5FD"
                       :             "#1D4ED8",
                  opacity:    isWrong ? 0.45 : 1,
                  boxShadow:  isCorrect ? "0 0 8px rgba(59,130,246,0.3)"
                            : dark      ? "0 2px 4px rgba(0,0,0,0.3)"
                            :             "0 2px 4px rgba(37,99,235,0.1)",
                }}
              >
                {key}
              </button>
            )
          })}
        </div>
      ))}
    </div>
  )
}