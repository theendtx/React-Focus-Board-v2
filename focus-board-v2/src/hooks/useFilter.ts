import { useState } from "react"
import type { Filter } from "../domain/types"

export function useFilter() {

  const [filter, setFilter] = useState<Filter>("all")

  return {
    filter,
    setFilter
  }
}