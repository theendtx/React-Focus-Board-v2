export type Card = {
  id: string
  title: string
  completed: boolean
}

export type List = {
  id: string
  title: string
  cards: Card[]
}

export type Board = {
  id: string
  title: string
  lists: List[]
}

export type Filter = "all" | "active" | "completed"