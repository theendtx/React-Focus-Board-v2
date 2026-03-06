import { useEffect, useState } from "react"
import BoardComponent from "../components/Board"
import { useBoards } from "../hooks/useBoards"
import { useFilter } from "../hooks/useFilter"
import type { Board, Filter } from "../domain/types"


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
  const [search, setSearch] = useState("")
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    document.body.classList.toggle("dark", darkMode)
  }, [darkMode])

  const filters: Filter[] = ["all", "active", "completed"]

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
          />
        ))}
      </main>
    </div>
  )
}
