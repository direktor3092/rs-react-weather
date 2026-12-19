import { useEffect } from 'react';
import { Outlet, useSearchParams } from 'react-router';
import { useCharacters } from '../hooks/useCharacters';
import { SearchBar } from '../components/SearchBar';
import { CharactersContent } from '../components/CharactersContent';

function parsePage(raw: string | null): number {
  if (!raw) return 1;
  const n = Number(raw);
  if (!Number.isInteger(n) || n < 1) return 1;
  return n;
}

export function CharactersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawPage = searchParams.get('page');
  const page = parsePage(rawPage);
  const search = searchParams.get('search') ?? '';

  const { characters, info, isLoading, error } = useCharacters(page, search);

  useEffect(() => {
    if (rawPage !== String(page)) {
      const next = new URLSearchParams(searchParams);
      next.set('page', String(page));
      setSearchParams(next, { replace: true });
    }
  }, [rawPage, page, searchParams, setSearchParams]);

  const handleSearch = (value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set('search', value);
    } else {
      next.delete('search');
    }
    next.set('page', '1');
    setSearchParams(next);
  };

  const handlePageChange = (newPage: number) => {
    const next = new URLSearchParams(searchParams);
    next.set('page', String(newPage));
    setSearchParams(next);
  };

  return (
    <section className="characters-page">
      <h2>Characters</h2>
      <SearchBar key={search} initialValue={search} onSearch={handleSearch} />
      <CharactersContent
        characters={characters}
        info={info}
        isLoading={isLoading}
        error={error}
        page={page}
        onPageChange={handlePageChange}
      />
      <Outlet />
    </section>
  );
}
