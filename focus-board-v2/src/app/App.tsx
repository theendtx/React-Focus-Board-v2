import { useState, useEffect } from "react"
import type { Board, Filter } from "../domain/types"
import BoardComponent from "../components/Board"
import { useBoards } from "../hooks/useBoards"

const initialBoards: Board[] = [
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
]

export default function App() {

  const [filter, setFilter] = useState<Filter>("all")
  const [search, setSearch] = useState("")
  const [darkMode, setDarkMode] = useState(false)
  const { boards, addCard, deleteCard, toggleCard } = useBoards(initialBoards)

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
            toggleCard={toggleCard}
          />
        ))}
      </main>
    </div>
  )
}
