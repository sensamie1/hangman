type Props = {
  wrongGuesses: number
}

export default function HangmanDrawing({ wrongGuesses }: Props) {
  return (
    <svg height="300" width="200" className="stroke-4">
      <line x1="10" y1="290" x2="150" y2="290" />
      <line x1="80" y1="290" x2="80" y2="20" />
      <line x1="80" y1="20" x2="150" y2="20" />
      <line x1="150" y1="20" x2="150" y2="50" />

      {wrongGuesses > 0 && <circle cx="150" cy="70" r="20" />}
      {wrongGuesses > 1 && <line x1="150" y1="90" x2="150" y2="150" />}
      {wrongGuesses > 2 && <line x1="150" y1="110" x2="120" y2="130" />}
      {wrongGuesses > 3 && <line x1="150" y1="110" x2="180" y2="130" />}
      {wrongGuesses > 4 && <line x1="150" y1="150" x2="120" y2="180" />}
      {wrongGuesses > 5 && <line x1="150" y1="150" x2="180" y2="180" />}
    </svg>
  )
}