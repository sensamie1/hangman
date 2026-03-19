type Props = {
  word: string
  guessedLetters: string[]
  reveal: boolean
}

export default function HangmanWord({ word, guessedLetters, reveal }: Props) {
  return (
    <div className="flex gap-3 text-3xl font-bold">
      {word.split("").map((letter, index) => (
        <span key={index} className="border-b-4 w-10 text-center">
          {guessedLetters.includes(letter) || reveal ? letter : ""}
        </span>
      ))}
    </div>
  )
}