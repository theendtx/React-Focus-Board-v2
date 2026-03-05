import type { List as ListType } from "../domain/types"
import Card from "./Card"

type ListProps = {
  list: ListType
}

export default function List({ list }: ListProps) {
  return (
    <div>
      <h3>{list.title}</h3>

      {list.cards.map(card => (
        <Card key={card.id} card={card} />
      ))}
    </div>
  )
}