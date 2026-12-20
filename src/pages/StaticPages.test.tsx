import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { AboutPage } from './AboutPage';
import { NotFoundPage } from './NotFoundPage';

describe('AboutPage', () => {
  it('renders author and course link', () => {
    render(<AboutPage />);

    expect(screen.getByRole('heading', { name: /about/iu })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /rs school react/iu })).toHaveAttribute(
      'href',
      'https://github.com/rolling-scopes-school/tasks/tree/master/react',
    );
  });
});

describe('NotFoundPage', () => {
  it('renders 404 message and link back', () => {
    render(
      <MemoryRouter>
        <NotFoundPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: /404/iu })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /каталог/iu })).toHaveAttribute(
      'href',
      '/characters?page=1',
    );
  });
});
