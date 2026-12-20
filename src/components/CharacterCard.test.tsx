import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { CharacterCard } from './CharacterCard';
import type { Character } from '../api/types';

const mockCharacter: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth', url: '' },
  location: { name: 'Citadel', url: '' },
  image: '',
  episode: [],
  url: '',
  created: '',
};

describe('CharacterCard', () => {
  it('renders link with current search', () => {
    render(
      <MemoryRouter initialEntries={['/characters?page=2&search=rick']}>
        <CharacterCard character={mockCharacter} />
      </MemoryRouter>,
    );

    const link = screen.getByRole('link', { name: /view details for rick sanchez/iu });
    expect(link).toHaveAttribute('href', '/characters/1?page=2&search=rick');
  });

  it('marks selected card when id matches URL', () => {
    render(
      <MemoryRouter initialEntries={['/characters/1?page=2']}>
        <CharacterCard character={mockCharacter} />
      </MemoryRouter>,
    );

    const link = screen.getByRole('link', { name: /view details for rick sanchez/iu });
    expect(link).toHaveAttribute('aria-current', 'page');
    expect(link).toHaveClass('character-card--selected');
  });
});
