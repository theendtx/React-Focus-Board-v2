import type { Board } from "../domain/types"
import BoardComponent from "../components/Board"

const boards: Board[] = [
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
          },
          {
            id: "card-2",
            title: "Learn TypeScript",
            completed: false
          }
        ]
      },
      {
        id: "list-2",
        title: "Done",
        cards: [
          {
            id: "card-3",
            title: "Setup project",
            completed: true
          }
        ]
      }
    ]
  }
]

export default function App() {
  return (
    <div>
      {boards.map(board => (
        <BoardComponent key={board.id} board={board} />
      ))}
    </div>
  )
}