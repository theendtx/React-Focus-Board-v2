import type { Board as BoardType } from "../domain/types"
import List from "./List"

type BoardProps = {
  board: BoardType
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
          addCard={addCard}
          deleteCard={deleteCard}
        />
      ))}
    </div>
  )
}