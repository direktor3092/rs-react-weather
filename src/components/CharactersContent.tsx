import type { Character, Info } from '../api/types';
import { CharacterCard } from './CharacterCard';
import { Pagination } from './Pagination';

interface CharactersContentProps {
  characters: Character[];
  info: Info | null;
  isLoading: boolean;
  error: string | null;
  page: number;
  onPageChange: (page: number) => void;
}

export function CharactersContent({
  characters,
  info,
  isLoading,
  error,
  page,
  onPageChange,
}: CharactersContentProps) {
  if (isLoading) {
    return <p className="status-message">Loading characters...</p>;
  }

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  if (characters.length === 0) {
    return <p className="status-message">No characters found.</p>;
  }

  return (
    <div className="characters-content">
      <ul className="character-grid">
        {characters.map((character) => (
          <li key={character.id}>
            <CharacterCard character={character} />
          </li>
        ))}
      </ul>
      {info && <Pagination page={page} pages={info.pages} onPageChange={onPageChange} />}
    </div>
  );
}
