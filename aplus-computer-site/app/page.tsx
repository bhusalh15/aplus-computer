export default function Home() {
  return (
    <main className="welcome-page">
      <section className="welcome-card" aria-labelledby="welcome-title">
        <div className="welcome-mark" aria-hidden="true">
          A+
        </div>
        <p className="welcome-eyebrow">Welcome to</p>
        <h1 id="welcome-title">A+ Computer</h1>
        <p className="welcome-description">
          Computers and technology, made simple.
        </p>
      </section>
    </main>
  );
}
