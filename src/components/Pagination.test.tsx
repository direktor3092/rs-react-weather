import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Pagination } from './Pagination';

describe('Pagination', () => {
  it('renders controls and calls onPageChange', () => {
    const onPageChange = vi.fn();
    render(<Pagination page={2} pages={3} onPageChange={onPageChange} />);

    expect(screen.getByText('Page 2 of 3')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /next/iu }));
    expect(onPageChange).toHaveBeenCalledWith(3);

    fireEvent.click(screen.getByRole('button', { name: /prev/iu }));
    expect(onPageChange).toHaveBeenCalledWith(1);
  });

  it('disables buttons at boundaries and returns null for single page', () => {
    const onPageChange = vi.fn();
    const { rerender, container } = render(
      <Pagination page={1} pages={3} onPageChange={onPageChange} />,
    );

    expect(screen.getByRole('button', { name: /prev/iu })).toBeDisabled();
    expect(screen.getByRole('button', { name: /next/iu })).not.toBeDisabled();

    rerender(<Pagination page={1} pages={1} onPageChange={onPageChange} />);
    expect(container).toBeEmptyDOMElement();
  });
});
