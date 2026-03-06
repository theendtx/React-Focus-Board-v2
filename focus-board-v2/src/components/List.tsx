import { useState } from "react"
import type { List as ListType } from "../domain/types"
import Card from "./Card"
import type { Filter } from "../domain/types"
import { useMemo } from "react"

type ListProps = {
  list: ListType
  boardId: string
  filter: Filter
  search: string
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
  toggleCard: (
    boardId: string,
    listId: string,
    cardId: string
  ) => void
}
export default function List({
  list,
  boardId,
  filter,
  search,
  addCard,
  deleteCard,
  toggleCard
}: ListProps) {
  const [title, setTitle] = useState("")

  const handleAdd = () => {
    const cleanTitle = title.trim()
    if (!cleanTitle) return
    addCard(boardId, list.id, cleanTitle)
    setTitle("")
  }

  const filteredCards = useMemo(() => {
    return list.cards.filter(card => {
      if (filter === "active" && card.completed) return false
      if (filter === "completed" && !card.completed) return false

      if (search && !card.title.toLowerCase().includes(search.toLowerCase())) {
        return false
      }

      return true
    })
  }, [list.cards, filter, search])

  return (
    <div className="list-block">
      <div className="list-header">
        <h3 className="list-title">{list.title}</h3>
        <span className="list-count">{filteredCards.length}</span>
      </div>

      <div className="cards-stack">
        {filteredCards.map(card => (
          <Card
            key={card.id}
            card={card}
            boardId={boardId}
            listId={list.id}
            deleteCard={deleteCard}
            toggleCard={toggleCard}
          />
        ))}
      </div>

      <div className="add-row">
        <input
          className="card-input"
          placeholder="New task"
          value={title}
          onChange={e => setTitle(e.target.value)}
          onKeyDown={e => {
            if (e.key === "Enter") {
              handleAdd()
            }
          }}
        />
        <button className="add-button" onClick={handleAdd}>Add</button>
      </div>
    </div>
  )
}
