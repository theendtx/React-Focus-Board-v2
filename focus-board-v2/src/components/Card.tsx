import type { Card as CardType } from "../domain/types"

type CardProps = {
  card: CardType
  boardId: string
  listId: string
  deleteCard: (
    boardId: string,
    listId: string,
    cardId: string
  ) => void
  toggleCard: (
    boardId: string,
    listId: string,
    cardId: string
  ) => void
}

export default function Card({
  card,
  boardId,
  listId,
  deleteCard,
  toggleCard
}: CardProps) {
  return (
    <article className="task-card">
      <label className="task-left">
        <input
          className="task-check"
          type="checkbox"
          checked={card.completed}
          onChange={() => toggleCard(boardId, listId, card.id)}
        />
        <span className={`task-title ${card.completed ? "done" : ""}`}>{card.title}</span>
      </label>

      <button
        className="delete-button"
        onClick={() => deleteCard(boardId, listId, card.id)}
      >
        Remove
      </button>
    </article>
  )
}
