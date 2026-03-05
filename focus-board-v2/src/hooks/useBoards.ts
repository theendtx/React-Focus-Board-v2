import { useState } from "react"
import type { Board } from "../domain/types"

export function useBoards(initialBoards: Board[]) {

  const [boards, setBoards] = useState<Board[]>(initialBoards)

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

  return {
    boards,
    addCard,
    deleteCard
  }
}