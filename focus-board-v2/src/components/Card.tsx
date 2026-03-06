import type { Card as CardType } from "../domain/types"
import { memo } from "react"

type CardProps = {
  card: CardType
  boardId: string
  listId: string
  deleteCard: (
    boardId: string,
    listId: string,
    cardId: string
  ) => void
}

function Card({ card, boardId, listId, deleteCard }: CardProps) {
  return (
    <div>
      <span>{card.title}</span>

      <button
        onClick={() => deleteCard(boardId, listId, card.id)}
      >
        delete
      </button>
    </div>
  )
}

export default memo(Card)