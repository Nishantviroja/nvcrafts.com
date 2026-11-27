import { APPS, playUrl } from './apps';

const EMAIL = 'info.nvcrafts@gmail.com';

export default function Home() {
  return (
    <>
      <header className="nav">
        <div className="wrap nav-row">
          <a href="#top" className="brand">
            NV Crafts
          </a>
          <nav className="nav-links">
            <a href="#apps">Apps</a>
            <a href="#contact" className="btn btn-small">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="wrap hero-inner">
            <span className="eyebrow">Independent app studio from India</span>
            <h1>
              Simple apps and games{' '}
              <br />
              people <span className="accent">love to use</span>.
            </h1>
            <p className="lead">
              We create mobile games and apps that are easy to use, fun to come back to and built with care in every detail.
            </p>
            <div className="hero-actions">
              <a href="#apps" className="btn">
                See our apps
              </a>
              <a href="#contact" className="btn btn-ghost">
                Work with us
              </a>
            </div>
          </div>
        </section>

        {/* APPS */}
        <section id="apps" className="section">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">Our apps</span>
              <h2>Made by NV Crafts</h2>
            </div>
            <div className="apps-grid">
              {APPS.map((a) => (
                <article key={a.pkg} className="app-card">
                  <div className="app-top">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={a.icon} alt={`${a.name} app icon`} width={64} height={64} loading="lazy" className="app-icon" />
                    <div>
                      <h3>{a.name}</h3>
                      <span className="tag">{a.tag}</span>
                      {a.note && <span className="tag tag-green">{a.note}</span>}
                    </div>
                  </div>
                  <p className="muted">{a.about}</p>
                  <a className="play-link" href={playUrl(a.pkg)} target="_blank" rel="noopener">
                    Get it on Google Play →
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section section-soft">
          <div className="wrap contact">
            <h2>Have an idea or a question?</h2>
            <p className="muted">Write to us — we usually reply within a day or two.</p>
            <a className="btn" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
          </div>
          <footer className="footer">
            <div className="wrap footer-row">
              <span className="brand">NV Crafts</span>
              <span className="muted small">© {new Date().getFullYear()} NV Crafts. All rights reserved.</span>
            </div>
          </footer>
        </section>
      </main>
    </>
  );
}
