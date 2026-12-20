interface PaginationProps {
  page: number;
  pages: number;
  onPageChange: (page: number) => void;
}

function getPageWindow(page: number, pages: number): number[] {
  if (pages <= 5) {
    return Array.from({ length: pages }, (_, i) => i + 1);
  }
  const start = Math.max(1, Math.min(page - 2, pages - 4));
  return Array.from({ length: 5 }, (_, i) => start + i);
}

export function Pagination({ page, pages, onPageChange }: PaginationProps) {
  if (pages <= 1) return null;

  const windowPages = getPageWindow(page, pages);

  return (
    <nav className="pagination" aria-label="Pagination">
      <button
        type="button"
        className="pagination-btn"
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
      >
        Prev
      </button>

      {windowPages.map((p) => (
        <button
          key={p}
          type="button"
          className={`pagination-btn${p === page ? ' pagination-btn--active' : ''}`}
          onClick={() => onPageChange(p)}
          aria-current={p === page ? 'page' : undefined}
        >
          {p}
        </button>
      ))}

      <button
        type="button"
        className="pagination-btn"
        onClick={() => onPageChange(page + 1)}
        disabled={page >= pages}
      >
        Next
      </button>

      <span className="pagination-info">
        Page {page} of {pages}
      </span>
    </nav>
  );
}
