export default function Home() {
  return (
    <div className="page">
      <aside className="sidebar">
        <section className="module">
          <div className="module-title">Your corner</div>
          <div className="module-body">
            <ul>
              <li>
                <a href="/">All frames</a>
              </li>
              <li>
                <a href="/">Saved</a>
              </li>
            </ul>
          </div>
        </section>
        <section className="module">
          <div className="module-title">Narrow the frame</div>
          <div className="module-body muted">Filters coming soon.</div>
        </section>
      </aside>

      <main className="main">
        <section className="module">
          <div className="module-title">The frame feed</div>
          <div className="module-body muted">Frames will appear here.</div>
        </section>
      </main>
    </div>
  );
}
