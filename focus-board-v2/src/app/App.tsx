import BoardComponent from "../components/Board"
import { useBoards } from "../hooks/useBoards"
import { useFilter } from "../hooks/useFilter"
import type { Board } from "../domain/types"

const initialBoards: Board[] = [
  {
    id: "board-1",
    title: "Focus Board",
    lists: [
      {
        id: "list-1",
        title: "Todo",
        cards: [
          {
            id: "card-1",
            title: "Learn React",
            completed: false
          }
        ]
      }
    ]
  }
]

export default function App() {

  const { boards, addCard, deleteCard } = useBoards(initialBoards)
  const { filter, setFilter } = useFilter()

  return (
    <div>

      <button onClick={() => setFilter("all")}>All</button>
      <button onClick={() => setFilter("active")}>Active</button>
      <button onClick={() => setFilter("completed")}>Completed</button>

      {boards.map(board => (
        <BoardComponent
          key={board.id}
          board={board}
          filter={filter}
          addCard={addCard}
          deleteCard={deleteCard}
        />
      ))}

    </div>
  )
}