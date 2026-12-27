import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ThemeProvider, useTheme } from './ThemeContext';
import { ThemeToggle } from '../components/ThemeToggle';

function Bad() {
  useTheme();
  return null;
}

beforeEach(() => {
  window.localStorage.clear();
  delete document.documentElement.dataset.theme;
});

describe('useTheme', () => {
  it('throws when used outside ThemeProvider', () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => render(<Bad />)).toThrow(/ThemeProvider/iu);
    consoleErrorSpy.mockRestore();
  });
});

describe('ThemeToggle', () => {
  it('toggles theme and persists to localStorage', () => {
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>,
    );

    expect(document.documentElement.dataset.theme).toBe('light');
    expect(window.localStorage.getItem('mini-shop-theme')).toBe('light');

    const button = screen.getByRole('button', { name: /switch to dark theme/iu });
    fireEvent.click(button);

    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(window.localStorage.getItem('mini-shop-theme')).toBe('dark');
  });
});
