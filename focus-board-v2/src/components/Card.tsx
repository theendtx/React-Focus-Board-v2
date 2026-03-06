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
    <article className="task-card">
      <span className="task-title">{card.title}</span>

      <button
        className="delete-button"
        onClick={() => deleteCard(boardId, listId, card.id)}
      >
        Remove
      </button>
    </article>
  )
}

export default memo(Card)
