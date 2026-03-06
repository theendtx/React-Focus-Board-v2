import { useState, useEffect } from "react"
import type { Board, Filter } from "../domain/types"
import BoardComponent from "../components/Board"

export default function App() {

  const [filter, setFilter] = useState<Filter>("all")
  const [search, setSearch] = useState("")
  const [darkMode, setDarkMode] = useState(false)

  const [boards, setBoards] = useState<Board[]>([
    {
      id: "board-1",
      title: "Work Board",
      lists: [
        {
          id: "list-1",
          title: "Todo",
          cards: [
            {
              id: "card-1",
              title: "Learn English",
              completed: false
            }
          ]
        }
      ]
    }
  ])

  useEffect(() => {
    document.body.classList.toggle("dark", darkMode)
  }, [darkMode])

  const filters: Filter[] = ["all", "active", "completed"]

  // ADD CARD
  const addCard = (
    boardId: string,
    listId: string,
    title: string
  ): void => {

    if (!title.trim()) return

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

  // TOGGLE COMPLETED
  const toggleCard = (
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
                      cards: list.cards.map(card =>
                        card.id === cardId
                          ? {
                              ...card,
                              completed: !card.completed
                            }
                          : card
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
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">Focus System</p>
          <h1 className="app-title">Focus Board V2</h1>
        </div>

        <button className="theme-button" onClick={() => setDarkMode(prev => !prev)}>
          {darkMode ? "Light mode" : "Dark mode"}
        </button>
      </header>

      <section className="toolbar">
        <div className="filter-group">
          {filters.map(filterValue => (
            <button
              key={filterValue}
              className={`filter-pill ${filter === filterValue ? "active" : ""}`}
              onClick={() => setFilter(filterValue)}
            >
              {filterValue}
            </button>
          ))}
        </div>

        <input
          className="search-input"
          placeholder="Search cards..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </section>

      <main className="board-grid">
        {boards.map(board => (
          <BoardComponent
            key={board.id}
            board={board}
            filter={filter}
            search={search}
            addCard={addCard}
            deleteCard={deleteCard}
            toggleCard={toggleCard}
          />
        ))}
      </main>
    </div>
  )
}
