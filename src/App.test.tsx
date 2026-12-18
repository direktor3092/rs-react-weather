import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { App } from './App';

describe('App', () => {
  it('renders layout with navigation links', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /character catalog/iu })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /characters/iu })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /about/iu })).toBeInTheDocument();
  });
});
