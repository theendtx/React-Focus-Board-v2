import { useState, useEffect } from "react"
import type { Board } from "../domain/types"

export function useBoards(initialBoards: Board[]) {

  const [boards, setBoards] = useState<Board[]>(() => {
    const stored = localStorage.getItem("boards")

    if (!stored) return initialBoards

    try {
      const parsed: unknown = JSON.parse(stored)

      if (Array.isArray(parsed)) {
        return parsed as Board[]
      }

      return initialBoards

    } catch {
      return initialBoards
    }
  })

  useEffect(() => {
    localStorage.setItem("boards", JSON.stringify(boards))
  }, [boards])

  const addCard = (
    boardId: string,
    listId: string,
    title: string
  ) => {
    const cleanTitle = title.trim()

    if (!cleanTitle) return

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
                          title: cleanTitle,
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

  return {
    boards,
    addCard,
    deleteCard,
    toggleCard
  }
}
