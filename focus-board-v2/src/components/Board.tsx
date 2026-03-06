import type { Board as BoardType } from "../domain/types"
import List from "./List"
import type { Filter } from "../domain/types"

type BoardProps = {
  board: BoardType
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

export default function Board({
  board,
  filter,
  search,
  addCard,
  deleteCard,
  toggleCard
}: BoardProps) {
  return (
    <section className="board-card">
      <h2 className="board-title">{board.title}</h2>

      {board.lists.map(list => (
        <List
          key={list.id}
          list={list}
          boardId={board.id}
          filter={filter}
          search={search}
          addCard={addCard}
          deleteCard={deleteCard}
          toggleCard={toggleCard}
        />
      ))}
    </section>
  )
}
