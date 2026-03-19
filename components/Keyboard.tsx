type Props = {
  guessedLetters: string[]
  addLetter: (letter: string) => void
  disabled: boolean
}

const KEYS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")

export default function Keyboard({ guessedLetters, addLetter, disabled }: Props) {
  return (
    <div className="grid grid-cols-7 gap-2 max-w-md">
      {KEYS.map(key => (
        <button
          key={key}
          disabled={guessedLetters.includes(key) || disabled}
          onClick={() => addLetter(key)}
          className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-lg disabled:opacity-40"
        >
          {key}
        </button>
      ))}
    </div>
  )
}