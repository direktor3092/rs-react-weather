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

function CharactersSkeleton() {
  return (
    <>
      <p className="visually-hidden">Loading characters...</p>
      <ul className="character-grid" aria-hidden="true">
        {Array.from({ length: 9 }).map((_, i) => (
          <li key={i}>
            <div className="skeleton-card">
              <div className="skeleton-avatar" />
              <div className="skeleton-line" />
              <div className="skeleton-line skeleton-line--short" />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

function CharactersEmpty() {
  return (
    <div className="empty-state">
      <span className="empty-state-icon" aria-hidden="true">
        🛸
      </span>
      <p className="status-message">No characters found.</p>
    </div>
  );
}

export function CharactersContent({
  characters,
  info,
  isLoading,
  error,
  page,
  onPageChange,
}: CharactersContentProps) {
  if (isLoading) return <CharactersSkeleton />;
  if (error) return <p className="error-message">{error}</p>;
  if (characters.length === 0) return <CharactersEmpty />;

  return (
    <div className="characters-content">
      <ul className="character-grid">
        {characters.map((character, index) => (
          <li key={character.id}>
            <CharacterCard character={character} index={index} />
          </li>
        ))}
      </ul>
      {info && <Pagination page={page} pages={info.pages} onPageChange={onPageChange} />}
    </div>
  );
}
