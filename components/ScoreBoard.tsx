type Props = {
  wins: number
  losses: number
}

export default function ScoreBoard({ wins, losses }: Props) {
  return (
    <div className="flex gap-6 text-lg font-semibold">
      <span>🏆 Wins: {wins}</span>
      <span>💀 Losses: {losses}</span>
    </div>
  )
}