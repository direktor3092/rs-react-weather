import type { Character } from '../api/types';
import { CharacterAvatar } from './CharacterAvatar';

interface CharacterDetailContentProps {
  id: number | null;
  isLoading: boolean;
  error: string | null;
  character: Character | null;
}

export function CharacterDetailContent({
  id,
  isLoading,
  error,
  character,
}: CharacterDetailContentProps) {
  if (id === null) {
    return <p className="error-message">Invalid character id.</p>;
  }

  if (isLoading) {
    return <p className="status-message">Loading character...</p>;
  }

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  if (!character) {
    return null;
  }

  return (
    <>
      <CharacterAvatar
        src={character.image}
        alt={character.name}
        className="character-detail-avatar"
      />
      <h3>{character.name}</h3>
      <ul className="character-detail-meta">
        <li>Status: {character.status}</li>
        <li>Species: {character.species}</li>
        <li>Gender: {character.gender}</li>
        <li>Origin: {character.origin.name}</li>
        <li>Location: {character.location.name}</li>
      </ul>
    </>
  );
}
