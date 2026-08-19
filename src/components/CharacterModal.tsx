import type { Character } from "../types/api";

interface CharacterModalProps {
  character: Character | null;
  onClose: () => void;
}

export function CharacterModal({ character, onClose }: CharacterModalProps) {
  if (!character) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <img src={character.image} alt={character.name} className="modal-image" />
        <h2>{character.name}</h2>
        <ul className="modal-details">
          <li>
            <strong>Status:</strong> {character.status}
          </li>
          <li>
            <strong>Species:</strong> {character.species}
          </li>
          <li>
            <strong>Gender:</strong> {character.gender}
          </li>
          <li>
            <strong>Origin:</strong> {character.origin.name}
          </li>
          <li>
            <strong>Last known location:</strong> {character.location.name}
          </li>
          <li>
            <strong>Episodes appeared in:</strong> {character.episode.length}
          </li>
        </ul>
      </div>
    </div>
  );
}
