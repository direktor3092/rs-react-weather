const TRANSPARENT_IMG =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

export interface FixtureCharacter {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: { name: string; url: string };
  location: { name: string; url: string };
  image: string;
  episode: string[];
  url: string;
  created: string;
}

export const mockRick: FixtureCharacter = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth (C-137)', url: '' },
  location: { name: 'Citadel of Ricks', url: '' },
  image: TRANSPARENT_IMG,
  episode: [],
  url: '',
  created: '',
};

export const mockMorty: FixtureCharacter = {
  id: 2,
  name: 'Morty Smith',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'unknown', url: '' },
  location: { name: 'Citadel of Ricks', url: '' },
  image: TRANSPARENT_IMG,
  episode: [],
  url: '',
  created: '',
};

export function makeListPayload(results: FixtureCharacter[], pages: number) {
  return {
    info: { count: results.length, pages, next: null, prev: null },
    results,
  };
}

export const LIST_ROUTE = /\/api\/character\?/u;
export const DETAIL_ROUTE = /\/api\/character\/\d+$/u;
