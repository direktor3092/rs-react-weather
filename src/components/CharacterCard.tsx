import { Link, useLocation, useMatch } from 'react-router';
import type { Character } from '../api/types';
import { CharacterAvatar } from './CharacterAvatar';

interface CharacterCardProps {
  character: Character;
  index?: number;
}

export function CharacterCard({ character, index }: CharacterCardProps) {
  const location = useLocation();
  const match = useMatch('/characters/:id');
  const isSelected = match?.params.id === String(character.id);

  return (
    <Link
      to={{ pathname: `/characters/${character.id}`, search: location.search }}
      className={`character-card${isSelected ? ' character-card--selected' : ''}`}
      style={{ animationDelay: `${Math.min(index ?? 0, 9) * 40}ms` }}
      aria-label={`View details for ${character.name}`}
      aria-current={isSelected ? 'page' : undefined}
    >
      <CharacterAvatar src={character.image} alt={character.name} className="character-avatar" />
      <span
        className={`character-status character-status--${character.status.toLowerCase()}`}
        aria-hidden="true"
      />
      <div className="character-info">
        <h3>{character.name}</h3>
        <p>
          {character.status} · {character.species}
        </p>
      </div>
    </Link>
  );
}
