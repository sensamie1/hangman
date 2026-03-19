"use client"
import { useTheme } from "@/context/ThemeContext"

type Props = {
  wrongGuesses: number
}

export default function HangmanDrawing({ wrongGuesses }: Props) {
  const { dark } = useTheme()
  const gallows = dark ? "#93C5FD" : "#3B82F6"
  const body    = dark ? "#E0F2FE" : "#1E3A8A"

  return (
    <svg height="100%" width="100%" viewBox="0 0 200 300" style={{ maxWidth: "280px", maxHeight: "280px" }}>
      <line x1="10" y1="290" x2="150" y2="290" stroke={gallows} strokeWidth="4" strokeLinecap="round" />
      <line x1="80" y1="290" x2="80"  y2="20"  stroke={gallows} strokeWidth="4" strokeLinecap="round" />
      <line x1="80" y1="20"  x2="150" y2="20"  stroke={gallows} strokeWidth="4" strokeLinecap="round" />
      <line x1="150" y1="20" x2="150" y2="50"  stroke={gallows} strokeWidth="3" strokeLinecap="round" />
      <line x1="80" y1="50"  x2="110" y2="20"  stroke={gallows} strokeWidth="2" strokeLinecap="round" strokeOpacity="0.4" />

      {wrongGuesses > 0 && (
        <circle cx="150" cy="70" r="20" fill="none" stroke={body} strokeWidth="3.5"
          style={{ animation: "popIn 0.3s ease-out" }} />
      )}
      {wrongGuesses > 1 && (
        <line x1="150" y1="90" x2="150" y2="165" stroke={body} strokeWidth="3.5" strokeLinecap="round"
          style={{ animation: "popIn 0.3s ease-out" }} />
      )}
      {wrongGuesses > 2 && (
        <line x1="150" y1="110" x2="118" y2="140" stroke={body} strokeWidth="3.5" strokeLinecap="round"
          style={{ animation: "popIn 0.3s ease-out" }} />
      )}
      {wrongGuesses > 3 && (
        <line x1="150" y1="110" x2="182" y2="140" stroke={body} strokeWidth="3.5" strokeLinecap="round"
          style={{ animation: "popIn 0.3s ease-out" }} />
      )}
      {wrongGuesses > 4 && (
        <line x1="150" y1="165" x2="118" y2="200" stroke={body} strokeWidth="3.5" strokeLinecap="round"
          style={{ animation: "popIn 0.3s ease-out" }} />
      )}
      {wrongGuesses > 5 && (
        <line x1="150" y1="165" x2="182" y2="200" stroke={body} strokeWidth="3.5" strokeLinecap="round"
          style={{ animation: "popIn 0.3s ease-out" }} />
      )}

      {/* Dead face */}
      {wrongGuesses > 5 && (
        <>
          <line x1="142" y1="62" x2="148" y2="68" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
          <line x1="148" y1="62" x2="142" y2="68" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
          <line x1="153" y1="62" x2="159" y2="68" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
          <line x1="159" y1="62" x2="153" y2="68" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
          <path d="M142 79 Q150 74 158 79" fill="none" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {/* Happy face */}
      {wrongGuesses > 0 && wrongGuesses <= 5 && (
        <>
          <circle cx="143" cy="66" r="2.5" fill={body} />
          <circle cx="157" cy="66" r="2.5" fill={body} />
          <path d="M142 76 Q150 83 158 76" fill="none" stroke={body} strokeWidth="2" strokeLinecap="round" />
        </>
      )}
    </svg>
  )
}