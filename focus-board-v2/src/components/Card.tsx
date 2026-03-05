import type { Card as CardType } from "../domain/types"

type CardProps = {
  card: CardType
}

export default function Card({ card }: CardProps) {
  return (
    <div>
      <span>{card.title}</span>
    </div>
  )
}