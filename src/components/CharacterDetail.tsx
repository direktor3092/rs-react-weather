import { useLocation, useNavigate, useParams } from 'react-router';
import { useCharacter } from '../hooks/useCharacter';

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

  const handleClose = () => {
    navigate({ pathname: '/characters', search: location.search });
  };

  return (
    <aside className="character-detail" aria-label="Character details">
      <button type="button" className="detail-close-btn" onClick={handleClose}>
        Close
      </button>

      {id === null && <p className="error-message">Invalid character id.</p>}

      {isLoading && <p className="status-message">Loading character...</p>}
      {error && <p className="error-message">{error}</p>}

      {!isLoading && !error && character && (
        <>
          <img src={character.image} alt={character.name} className="character-detail-avatar" />
          <h3>{character.name}</h3>
          <ul className="character-detail-meta">
            <li>Status: {character.status}</li>
            <li>Species: {character.species}</li>
            <li>Gender: {character.gender}</li>
            <li>Origin: {character.origin.name}</li>
            <li>Location: {character.location.name}</li>
          </ul>
        </>
      )}
    </aside>
  );
}
