import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <section className="not-found">
      <div className="not-found-code" aria-hidden="true">
        404
      </div>
      <h1>404: Page not found</h1>
      <p>Такой страницы не существует.</p>
      <Link className="not-found-link" to="/characters?page=1">
        Вернуться в каталог
      </Link>
    </section>
  );
}
