import type { Board as BoardType } from "../domain/types"
import List from "./List"
import type { Filter } from "../domain/types"

type BoardProps = {
  board: BoardType
  filter: Filter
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

export default function Board({
  board,
  filter,
  addCard,
  deleteCard
}: BoardProps) {
  return (
    <div>
      <h2>{board.title}</h2>

      {board.lists.map(list => (
        <List
          key={list.id}
          list={list}
          boardId={board.id}
          filter={filter}
          addCard={addCard}
          deleteCard={deleteCard}
        />
      ))}
    </div>
  )
}