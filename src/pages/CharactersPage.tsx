import { Outlet, useMatch } from 'react-router';
import { useCharacters } from '../hooks/useCharacters';
import { useCharactersParams } from '../hooks/useCharactersParams';
import { SearchBar } from '../components/SearchBar';
import { CharactersContent } from '../components/CharactersContent';

export function CharactersPage() {
  const { page, search, changeSearch, changePage } = useCharactersParams();
  const { characters, info, isLoading, error } = useCharacters(page, search);
  const detailMatch = useMatch('/characters/:id');
  const hasDetail = Boolean(detailMatch?.params.id);

  return (
    <section className="characters-page">
      <h2>Characters</h2>
      <SearchBar key={search} initialValue={search} onSearch={changeSearch} />
      <div
        className={
          hasDetail ? 'characters-layout characters-layout--with-detail' : 'characters-layout'
        }
      >
        <CharactersContent
          characters={characters}
          info={info}
          isLoading={isLoading}
          error={error}
          page={page}
          onPageChange={changePage}
        />
        <Outlet />
      </div>
    </section>
  );
}
