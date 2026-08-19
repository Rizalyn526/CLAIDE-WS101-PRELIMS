import type { Character } from "../types/api";
import { Card } from "./Card";

interface ItemListProps {
  items: Character[];
  onSelect: (character: Character) => void;
}

export function ItemList({ items, onSelect }: ItemListProps) {
  if (items.length === 0) {
    return <p className="empty-state">No characters found.</p>;
  }

  return (
    <div className="item-grid">
      {items.map((character) => (
        <Card
          key={character.id}
          title={character.name}
          subtitle={`${character.species} · ${character.status}`}
          imageUrl={character.image}
          onClick={() => onSelect(character)}
        >
          <span className={`status-dot status-${character.status.toLowerCase()}`} />
        </Card>
      ))}
    </div>
  );
}
