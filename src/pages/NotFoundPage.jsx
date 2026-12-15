import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <main className="auth-body">
      <section className="panel panel-pad" aria-labelledby="not-found-title">
        <h1 id="not-found-title">Page not found</h1>
        <p>We couldn't find that Daymark page.</p>
        <Link className="primary-link" to="/">Back to Daymark</Link>
      </section>
    </main>
  );
}