import { useState } from "react"
import type { List as ListType } from "../domain/types"
import Card from "./Card"

type ListProps = {
  list: ListType
  boardId: string
  addCard: (
    boardId: string,
    listId: string,
    title: string
  ) => void
  deleteCard: (
    boardId: string,
    listId: string,
    cardId: string
  ) => void
}

export default function List({
  list,
  boardId,
  addCard,
  deleteCard
}: ListProps) {
  const [title, setTitle] = useState("")

  const handleAdd = () => {
    if (!title.trim()) return
    addCard(boardId, list.id, title)
    setTitle("")
  }

  return (
    <div>
      <h3>{list.title}</h3>

      {list.cards.map(card => (
        <Card
          key={card.id}
          card={card}
          boardId={boardId}
          listId={list.id}
          deleteCard={deleteCard}
        />
      ))}

      <div>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="New card"
        />
        <button onClick={handleAdd}>Add</button>
      </div>
    </div>
  )
}