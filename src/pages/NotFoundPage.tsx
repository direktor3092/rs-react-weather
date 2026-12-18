import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <section>
      <h1>404 — Page not found</h1>
      <p>Такой страницы не существует.</p>
      <Link to="/characters?page=1">Вернуться в каталог</Link>
    </section>
  );
}
