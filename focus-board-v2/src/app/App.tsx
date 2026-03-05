import { useState } from "react"
import type { Board } from "../domain/types"
import BoardComponent from "../components/Board"
import type { Filter } from "../domain/types"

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
  const [boards, setBoards] = useState<Board[]>(initialBoards)
  const [filter, setFilter] = useState<Filter>("all")

  // ADD CARD
  const addCard = (
    boardId: string,
    listId: string,
    title: string
  ) => {
    setBoards(prev =>
      prev.map(board =>
        board.id === boardId
          ? {
              ...board,
              lists: board.lists.map(list =>
                list.id === listId
                  ? {
                      ...list,
                      cards: [
                        ...list.cards,
                        {
                          id: Date.now().toString(),
                          title,
                          completed: false
                        }
                      ]
                    }
                  : list
              )
            }
          : board
      )
    )
  }

  // DELETE CARD
  const deleteCard = (
    boardId: string,
    listId: string,
    cardId: string
  ) => {
    setBoards(prev =>
      prev.map(board =>
        board.id === boardId
          ? {
              ...board,
              lists: board.lists.map(list =>
                list.id === listId
                  ? {
                      ...list,
                      cards: list.cards.filter(
                        card => card.id !== cardId
                      )
                    }
                  : list
              )
            }
          : board
      )
    )
  }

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