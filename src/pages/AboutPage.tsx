import { Link } from 'react-router';

export function AboutPage() {
  return (
    <section className="about-page">
      <h1>About</h1>
      <p>
        Mini-shop: a study SPA project for the{' '}
        <a
          href="https://github.com/rolling-scopes-school/tasks/tree/master/react"
          target="_blank"
          rel="noreferrer"
        >
          RS School React
        </a>{' '}
        course.
      </p>
      <p>
        Author: direktor3092 ·{' '}
        <a href="https://github.com/direktor3092" target="_blank" rel="noreferrer">
          GitHub
        </a>
      </p>
      <Link to="/products" className="about-page-back">
        Back to products
      </Link>
    </section>
  );
}
