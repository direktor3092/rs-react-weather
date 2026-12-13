import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { App } from './App';

beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn());
  window.localStorage.clear();
});

describe('App Integration', () => {
  it('renders input and handles search', async () => {
    vi.mocked(globalThis.fetch)
      .mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ results: [{ latitude: 51, longitude: 0, name: 'London' }] }),
      } as Response)
      .mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ current: { temperature_2m: 20, weather_code: 0 } }),
      } as Response);

    render(<App />);

    const input = screen.getByLabelText(/City name/iu);
    const button = screen.getByRole('button', { name: /Search/iu });

    fireEvent.change(input, { target: { value: 'London' } });
    fireEvent.click(button);

    expect(screen.getByText(/Loading.../iu)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText('London')).toBeInTheDocument();
      expect(screen.getByText(/20 °C/u)).toBeInTheDocument();
    });
  });
});
