export default function NotFound() {
  return (
    <article className="page">
      <div className="wrap">
        <p className="t-label muted">404</p>
        <h1>This page does not exist</h1>
        <p className="t-lead">The link may be old. The home page lists every product, game and client build.</p>
        <p style={{ marginTop: "var(--s-6)" }}><a className="link" href="/">Go to the home page</a></p>
      </div>
    </article>
  );
}
