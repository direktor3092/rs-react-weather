import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CharacterAvatar } from './CharacterAvatar';

describe('CharacterAvatar', () => {
  it('renders image when src is provided', () => {
    render(
      <CharacterAvatar src="https://example.com/a.jpg" alt="Rick" className="character-avatar" />,
    );
    expect(screen.getByRole('img', { name: 'Rick' })).toBeInTheDocument();
  });

  it('renders placeholder when src is empty or image fails', () => {
    const { rerender } = render(<CharacterAvatar src="" alt="Rick" className="character-avatar" />);
    expect(screen.getByText('R')).toBeInTheDocument();

    rerender(
      <CharacterAvatar src="https://example.com/b.jpg" alt="Rick" className="character-avatar" />,
    );
    fireEvent.error(screen.getByRole('img', { name: 'Rick' }));
    expect(screen.getByText('R')).toBeInTheDocument();
  });
});
