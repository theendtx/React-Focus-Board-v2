import type { Board as BoardType } from "../domain/types"
import List from "./List"

type BoardProps = {
  board: BoardType
}

export default function Board({ board }: BoardProps) {
  return (
    <div>
      <h2>{board.title}</h2>

      {board.lists.map(list => (
        <List key={list.id} list={list} />
      ))}
    </div>
  )
}