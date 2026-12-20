import { useCallback, useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router';
import { useCharacter } from '../hooks/useCharacter';
import { CharacterDetailContent } from './CharacterDetailContent';

function parseId(raw: string | undefined): number | null {
  if (!raw) return null;
  const n = Number(raw);
  if (!Number.isInteger(n) || n < 1) return null;
  return n;
}

export function CharacterDetail() {
  const { id: rawId } = useParams<{ id: string }>();
  const id = parseId(rawId);
  const navigate = useNavigate();
  const location = useLocation();
  const { character, isLoading, error } = useCharacter(id);

  const handleClose = useCallback(() => {
    navigate({ pathname: '/characters', search: location.search });
  }, [navigate, location.search]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleClose]);

  return (
    <>
      <button
        type="button"
        className="character-detail-backdrop"
        aria-label="Dismiss backdrop"
        onClick={handleClose}
      />
      <aside className="character-detail" aria-label="Character details">
        <button type="button" className="detail-close-btn" onClick={handleClose}>
          Close
        </button>
        <CharacterDetailContent id={id} isLoading={isLoading} error={error} character={character} />
      </aside>
    </>
  );
}
