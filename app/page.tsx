import { APPS, playUrl } from './apps';

const EMAIL = 'info.nvcrafts@gmail.com';

const SERVICES = [
  { title: 'Mobile apps', text: 'Clean, fast Android apps built around one thing done really well.', icon: '📱' },
  { title: 'Casual games', text: 'Puzzle and casual games with daily challenges, leaderboards and achievements.', icon: '🎮' },
  { title: 'Design', text: 'Simple, friendly interfaces, icons and store artwork that people enjoy using.', icon: '✏️' },
  { title: 'Growth', text: 'Store listings, analytics and ads set up so the right people find your app.', icon: '📈' },
];

const STATS = [
  { value: `${APPS.length}`, label: 'apps & games on Google Play' },
  { value: '2,500', label: 'levels in Arrow Puzzle' },
  { value: '10K+', label: 'downloads of Naam Jap Counter' },
];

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
            <a href="#services">What we do</a>
            <a href="#about">About</a>
            <a href="#contact" className="btn btn-small">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* HERO — background picture: put it at public/bg.jpg (see globals.css .hero) */}
        <section className="hero">
          <div className="wrap hero-inner">
            <span className="eyebrow">Independent app studio from India</span>
            <h1>
              Simple apps and games
              <br />
              people <span className="accent">love to use</span>.
            </h1>
            <p className="lead">
              NV Crafts designs and builds Android apps and games — from brain puzzles to everyday helpers — with care for every
              detail.
            </p>
            <div className="hero-actions">
              <a href="#apps" className="btn">
                See our apps
              </a>
              <a href="#contact" className="btn btn-ghost">
                Work with us
              </a>
            </div>
            <div className="stats">
              {STATS.map((s) => (
                <div key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* APPS */}
        <section id="apps" className="section">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">Our apps</span>
              <h2>Made by NV Crafts</h2>
              <p className="muted">Free on Google Play.</p>
            </div>
            <div className="apps-grid">
              {APPS.map((a) => (
                <article key={a.pkg} className="app-card">
                  <div className="app-top">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={a.icon} alt="" width={64} height={64} className="app-icon" />
                    <div>
                      <h3>{a.name}</h3>
                      <span className="tag">{a.tag}</span>
                      {a.note && <span className="tag tag-green">{a.note}</span>}
                    </div>
                  </div>
                  <p className="app-tagline">{a.tagline}</p>
                  <p className="muted">{a.about}</p>
                  <a className="play-link" href={playUrl(a.pkg)} target="_blank" rel="noopener">
                    Get it on Google Play →
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="section section-soft">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">What we do</span>
              <h2>From idea to Google Play</h2>
            </div>
            <div className="services-grid">
              {SERVICES.map((s) => (
                <div key={s.title} className="service">
                  <span className="service-icon" aria-hidden="true">
                    {s.icon}
                  </span>
                  <h3>{s.title}</h3>
                  <p className="muted">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section">
          <div className="wrap about">
            <div>
              <span className="eyebrow">About</span>
              <h2>A small studio that ships</h2>
            </div>
            <div className="about-text">
              <p>
                NV Crafts is an independent studio building apps and games for Android. We keep things simple: one clear idea per
                app, a calm and friendly design, and steady updates based on what players tell us.
              </p>
              <p>
                Our games come with daily challenges, leaderboards and Google Play Games achievements, and every app respects your
                privacy.
              </p>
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
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-row">
          <span className="brand">NV Crafts</span>
          <nav>
            <a href="https://arrow-puzzle-aa.web.app/privacy-policy.html" target="_blank" rel="noopener">
              Privacy policy
            </a>
            <a href="https://arrow-puzzle-aa.web.app/terms.html" target="_blank" rel="noopener">
              Terms
            </a>
            <a href={`mailto:${EMAIL}`}>Contact</a>
          </nav>
          <span className="muted small">© {new Date().getFullYear()} NV Crafts. All rights reserved.</span>
        </div>
      </footer>
    </>
  );
}
