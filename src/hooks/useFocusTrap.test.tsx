import { fireEvent, render, screen } from '@testing-library/react';
import { useRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { useFocusTrap } from './useFocusTrap';

function TestTrap({ onEscape }: { onEscape: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap({ containerRef: ref, onEscape });
  return (
    <div ref={ref} tabIndex={-1} data-testid="trap">
      <button type="button">First</button>
      <button type="button">Last</button>
    </div>
  );
}

function EmptyTrap() {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap({ containerRef: ref, onEscape: vi.fn() });
  return <div ref={ref} tabIndex={-1} data-testid="empty-trap" />;
}

describe('useFocusTrap: initial focus and Escape', () => {
  it('focuses the first focusable element on mount', () => {
    render(<TestTrap onEscape={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'First' })).toHaveFocus();
  });

  it('calls onEscape when Escape is pressed', () => {
    const onEscape = vi.fn();
    render(<TestTrap onEscape={onEscape} />);
    fireEvent.keyDown(screen.getByTestId('trap'), { key: 'Escape' });
    expect(onEscape).toHaveBeenCalledTimes(1);
  });
});

describe('useFocusTrap: Tab wraps inside container', () => {
  it('wraps Tab from last to first', () => {
    render(<TestTrap onEscape={vi.fn()} />);
    const last = screen.getByRole('button', { name: 'Last' });
    last.focus();
    fireEvent.keyDown(screen.getByTestId('trap'), { key: 'Tab' });
    expect(screen.getByRole('button', { name: 'First' })).toHaveFocus();
  });

  it('wraps Shift+Tab from first to last', () => {
    render(<TestTrap onEscape={vi.fn()} />);
    const first = screen.getByRole('button', { name: 'First' });
    first.focus();
    fireEvent.keyDown(screen.getByTestId('trap'), { key: 'Tab', shiftKey: true });
    expect(screen.getByRole('button', { name: 'Last' })).toHaveFocus();
  });

  it('wraps Shift+Tab to last when focus is outside container', () => {
    const outside = document.createElement('button');
    outside.textContent = 'outside';
    document.body.append(outside);
    render(<TestTrap onEscape={vi.fn()} />);
    outside.focus();
    fireEvent.keyDown(screen.getByTestId('trap'), { key: 'Tab', shiftKey: true });
    expect(screen.getByRole('button', { name: 'Last' })).toHaveFocus();
    outside.remove();
  });
});

describe('useFocusTrap: edge cases', () => {
  it('focuses container when there are no focusable elements', () => {
    render(<EmptyTrap />);
    expect(screen.getByTestId('empty-trap')).toHaveFocus();
  });

  it('prevents Tab when container has no focusable elements', () => {
    render(<EmptyTrap />);
    const container = screen.getByTestId('empty-trap');
    const event = new KeyboardEvent('keydown', {
      key: 'Tab',
      bubbles: true,
      cancelable: true,
    });
    container.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
  });

  it('returns focus to previously focused element on unmount', () => {
    const trigger = document.createElement('button');
    trigger.textContent = 'trigger';
    document.body.append(trigger);
    trigger.focus();

    const { unmount } = render(<TestTrap onEscape={vi.fn()} />);
    expect(trigger).not.toHaveFocus();

    unmount();
    expect(trigger).toHaveFocus();
    trigger.remove();
  });
});
