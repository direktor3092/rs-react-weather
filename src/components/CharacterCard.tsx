import type { Character } from '../api/types';

interface CharacterCardProps {
  character: Character;
}

export function CharacterCard({ character }: CharacterCardProps) {
  return (
    <article className="character-card">
      <img src={character.image} alt={character.name} className="character-avatar" />
      <div className="character-info">
        <h3>{character.name}</h3>
        <p>
          {character.status} — {character.species}
        </p>
      </div>
    </article>
  );
}
