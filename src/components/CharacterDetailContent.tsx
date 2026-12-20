import type { Character } from '../api/types';
import { CharacterAvatar } from './CharacterAvatar';

interface CharacterDetailContentProps {
  id: number | null;
  isLoading: boolean;
  error: string | null;
  character: Character | null;
}

function CharacterDetailMedia({ character }: { character: Character }) {
  return (
    <>
      {character.image && (
        <div
          className="character-detail-hero"
          aria-hidden="true"
          style={{ backgroundImage: `url(${character.image})` }}
        />
      )}
      <CharacterAvatar
        src={character.image}
        alt={character.name}
        className="character-detail-avatar"
      />
    </>
  );
}

function CharacterDetailMeta({ character }: { character: Character }) {
  return (
    <dl className="character-detail-meta">
      <dt>Status</dt>
      <dd>{character.status}</dd>
      <dt>Species</dt>
      <dd>{character.species}</dd>
      <dt>Gender</dt>
      <dd>{character.gender}</dd>
      <dt>Origin</dt>
      <dd>{character.origin.name}</dd>
      <dt>Location</dt>
      <dd>{character.location.name}</dd>
    </dl>
  );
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
      <CharacterDetailMedia character={character} />
      <h3>{character.name}</h3>
      <CharacterDetailMeta character={character} />
    </>
  );
}
