import { useEffect } from 'react';
import { useSearchParams } from 'react-router';

function parsePage(raw: string | null): number {
  if (!raw) return 1;
  const n = Number(raw);
  if (!Number.isInteger(n) || n < 1) return 1;
  return n;
}

function scrollToTop() {
  if (window.scrollY > 0) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

export function useCharactersParams() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawPage = searchParams.get('page');
  const page = parsePage(rawPage);
  const search = searchParams.get('search') ?? '';

  useEffect(() => {
    if (rawPage !== String(page)) {
      const next = new URLSearchParams(searchParams);
      next.set('page', String(page));
      setSearchParams(next, { replace: true });
    }
  }, [rawPage, page, searchParams, setSearchParams]);

  const changeSearch = (value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set('search', value);
    } else {
      next.delete('search');
    }
    next.set('page', '1');
    setSearchParams(next);
    scrollToTop();
  };

  const changePage = (newPage: number) => {
    const next = new URLSearchParams(searchParams);
    next.set('page', String(newPage));
    setSearchParams(next);
    scrollToTop();
  };

  return { page, search, changeSearch, changePage };
}
