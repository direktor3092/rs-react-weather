import { Link, useLocation } from 'react-router';
import type { Character } from '../api/types';

interface CharacterCardProps {
  character: Character;
}

export function CharacterCard({ character }: CharacterCardProps) {
  const location = useLocation();

  return (
    <Link
      to={{ pathname: `/characters/${character.id}`, search: location.search }}
      className="character-card"
      aria-label={`View details for ${character.name}`}
    >
      <img src={character.image} alt={character.name} className="character-avatar" />
      <div className="character-info">
        <h3>{character.name}</h3>
        <p>
          {character.status} — {character.species}
        </p>
      </div>
    </Link>
  );
}
