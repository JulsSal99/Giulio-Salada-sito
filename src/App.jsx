import facebookIcon from "../images/fb.png";
import instagramIcon from "../images/instagram.png";
import linkedinIcon from "../images/linkedin.png";
import profileImage from "../images/profile.jpg";
import soundcloudIcon from "../images/soundcloud.png";
// import tiktokIcon from "../images/tiktok.png";
import youtubeIcon from "../images/youtube.png";

const navigation = [
  { label: "Profilo", href: "#profilo" },
  { label: "Esperienza", href: "#esperienza" },
  { label: "Formazione", href: "#formazione" },
  { label: "Musica & codice", href: "#musica" },
];

const skills = [
  "Microsoft SQL Server",
  "Microsoft .NET",
  "Visual Studio",
  "Visual Studio Code",
  "React",
  "ORM",
  "Mobile development"
];

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/giulio-salada-4b7a46284/", icon: linkedinIcon },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCdmZcXTxqFVnbHLmxN-DUTQ", icon: youtubeIcon },
  { label: "SoundCloud", href: "https://soundcloud.com/triolgm-lollo", icon: soundcloudIcon },
  { label: "Instagram", href: "https://www.instagram.com/juls_99_/", icon: instagramIcon },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=100007041978603", icon: facebookIcon },
  // { label: "TikTok", href: "https://www.tiktok.com/@parallasseoperativo", icon: tiktokIcon },
];

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M4.5 10h11m-4.5-4.5L15.5 10 11 14.5" />
    </svg>
  );
}

function App() {
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#inizio" aria-label="Giulio Salada, inizio">
          <span className="wordmark-mark">GS</span>
          <span>Giulio Salada</span>
        </a>
        <nav className="main-nav" aria-label="Navigazione principale">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header-contact" href="mailto:giulio.salada@gmail.com">
          Parliamone <ArrowIcon />
        </a>
      </header>

      <main>
        <section className="hero section-wrap" id="inizio">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" />
              Software developer full stack · Brescia, Italia
            </p>
            <h1>
              Sviluppo software
              <br />
              <span>dal database</span>
              <br />
              all’interfaccia.
            </h1>
            <p className="hero-intro">
              Sono Giulio, programmatore software in EvEnt. Lavoro su progetti
              full stack, da Microsoft SQL Server e .NET fino alle interfacce
              React o Mobile, anche per grandi realtà industriali e siderurgiche.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#esperienza">
                Scopri il mio percorso <ArrowIcon />
              </a>
              <a className="text-link" href="https://github.com/JulsSal99">
                <span className="github-mark" aria-hidden="true">
                  GH
                </span>
                GitHub
              </a>
            </div>
            <div className="hero-skills" aria-label="Competenze principali">
              {skills.slice(0, 4).map((skill) => (
                <span className="skill-pill" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div className="hero-visual" aria-label="Stack di sviluppo full stack">
            <div className="stack-card">
              <div className="stack-card-header">
                <span className="window-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="stack-file">il-mio-stack</span>
                <span className="stack-status">FULL STACK</span>
              </div>
              <div className="stack-flow">
                <div className="stack-step">
                  <span className="stack-step-icon database-icon">DB</span>
                  <span>
                    <small>DATI</small>
                    <strong>Microsoft SQL Server</strong>
                  </span>
                  <span className="stack-step-number">01</span>
                </div>
                <span className="stack-connector" />
                <div className="stack-step">
                  <span className="stack-step-icon backend-icon">.NET</span>
                  <span>
                    <small>BACKEND</small>
                    <strong>Microsoft .NET</strong>
                  </span>
                  <span className="stack-step-number">02</span>
                </div>
                <span className="stack-connector" />
                <div className="stack-step">
                  <span className="stack-step-icon frontend-icon">UI</span>
                  <span>
                    <small>FRONTEND</small>
                    <strong>React</strong>
                  </span>
                  <span className="stack-step-number">03</span>
                </div>
              </div>
            </div>
            <div className="floating-note">
              <span className="note-icon" aria-hidden="true">
                {"<>"}
              </span>
              <span>
                <strong>Dal dato all’interfaccia</strong>
                <small>Un approccio full stack</small>
              </span>
            </div>
            <span className="visual-orbit orbit-one" />
            <span className="visual-orbit orbit-two" />
          </div>
          <a className="scroll-cue" href="#profilo">
            <span className="scroll-line" />
            Scorri per conoscermi
          </a>
        </section>

        <section className="intro-section section-wrap" id="profilo">
          <div className="section-label">
            <span>01</span> / PROFILO
          </div>
          <div className="intro-content">
            <h2>
              Dalla base dati al frontend:
              <br />
              <span>seguo tutto il flusso.</span>
            </h2>
            <p>
              Nel mio lavoro unisco dati e database Microsoft SQL Server,
              sviluppo con Microsoft .NET e frontend React. Seguire progetti
              per realtà industriali, in particolare nel settore siderurgico,
              mi ha permesso di conoscere meglio i processi produttivi e i
              flussi aziendali a cui il software deve dare supporto.
            </p>
            <a className="text-link" href="https://github.com/JulsSal99">
              Dai un’occhiata ai miei progetti <ArrowIcon />
            </a>
          </div>
        </section>

        <section className="experience-section section-wrap" id="esperienza">
          <div className="section-heading">
            <div>
              <div className="section-label">
                <span>02</span> / ESPERIENZA
              </div>
              <h2>Il mio percorso professionale</h2>
            </div>
            <p>
              Esperienze diverse, una direzione chiara: costruire software
              utile.
            </p>
          </div>
          <div className="timeline">
            <article className="timeline-item current-role">
              <div className="timeline-marker" />
              <div className="timeline-date">NOV 2024 — PRESENTE</div>
              <div className="timeline-card">
                <div className="timeline-card-top">
                  <div>
                    <h3>Programmatore software</h3>
                    <p className="company">EvEnt it <span>·</span> Full-time</p>
                  </div>
                  <span className="current-badge">
                    <span className="status-dot" /> Attuale
                  </span>
                </div>
                <p className="role-description">
                  Sviluppo full stack, dai database Microsoft SQL Server e
                  dall’applicazione .NET fino alle interfacce React, con
                  attività anche in ambito Android. Collaboro su progetti per
                  grandi realtà industriali, soprattutto nel settore
                  siderurgico: conoscerne i processi aziendali è parte
                  importante del lavoro. Ho inoltre sviluppato sistemi OCR
                  documentale locali e basati su Azure OCR.
                </p>
                <div className="tag-list">
                  <span>Microsoft SQL Server</span>
                  <span>.NET</span>
                  <span>Entity Framework ORM</span>
                  <span>Github</span>
                  <span>.Net MAUI</span>
                  <span>React</span>
                  <span>React Native</span>
                  <span>OCR documentale</span>
                  <span>Azure OCR</span>
                </div>
              </div>
            </article>
            <article className="timeline-item">
              <div className="timeline-marker" />
              <div className="timeline-date">SET 2024 — OTT 2024</div>
              <div className="timeline-card">
                <div className="timeline-card-top">
                  <div>
                    <h3>Banking IT Engineer</h3>
                    <p className="company">OCS · Umana</p>
                  </div>
                </div>
                <p className="role-description">
                  Esperienza nel settore banking IT con COBOL e sistemi IBM
                  iSeries (AS/400).
                </p>
                <div className="tag-list">
                  <span>COBOL</span>
                  <span>IBM iSeries / AS/400</span>
                </div>
              </div>
            </article>
            <article className="timeline-item">
              <div className="timeline-marker" />
              <div className="timeline-date">2018 — ORZINUOVI</div>
              <div className="timeline-card">
                <div className="timeline-card-top">
                  <div>
                    <h3>Stage informatico</h3>
                    <p className="company">Comune di Orzinuovi</p>
                  </div>
                </div>
                <p className="role-description">
                  Assistenza informatica di base.
                </p>
              </div>
            </article>
            <article className="timeline-item">
              <div className="timeline-marker" />
              <div className="timeline-date">2016 — ORZINUOVI</div>
              <div className="timeline-card">
                <div className="timeline-card-top">
                  <div>
                    <h3>Stage</h3>
                    <p className="company">STAGEMAGGIOLI S.P.A.</p>
                  </div>
                </div>
                <ul className="role-description role-description-list">
                  <li>Assistenza clienti</li>
                  <li>Affiancamento alla programmazione su sistemi Oracle</li>
                </ul>
              </div>
            </article>
          </div>
        </section>

        <section className="education-section section-wrap" id="formazione">
          <div className="section-label">
            <span>03</span> / FORMAZIONE
          </div>
          <div className="education-card">
            <div className="education-icon" aria-hidden="true">
              Uni
            </div>
            <div className="education-main">
              <p className="education-date">2020 — 2024</p>
              <h2>Laurea in Informatica Musicale</h2>
              <p className="company">Università degli Studi di Milano</p>
              <p className="education-description">
                Un percorso tra informatica, programmazione e tecnologie
                musicali. Tesi: <strong>Realizzazione di un dataset di voci
                per la generazione procedurale di dialoghi</strong>.
                Votazione finale: <strong>91/110</strong>.
              </p>
              <div className="tag-list">
                <span>Programmazione</span>
                <span>Python</span>
                <span>Audio digitale</span>
                <span>Musica</span>
              </div>
            </div>
            <div className="grade">
              <strong>91</strong>
              <span>VOTAZIONE</span>
            </div>
          </div>
          <div className="education-card high-school-card">
            <div className="education-icon" aria-hidden="true">
              IIS
            </div>
            <div className="education-main">
              <p className="education-date">DIPLOMA</p>
              <h2>
                Diploma di Liceo Scientifico — Opzione Scienze Applicate
              </h2>
              <p className="company">
                Liceo Scientifico Opzione Scienze Applicate "Galileo Galilei"
                · Crema (CR)
              </p>
            </div>
          </div>
        </section>

        <section className="music-section" id="musica">
          <div className="music-inner section-wrap">
            <div className="section-label">
              <span>04</span> / UN’ALTRA FREQUENZA
            </div>
            <div className="music-content">
              <div>
                <p className="music-kicker">INFORMATICA MUSICALE</p>
                <h2>
                  Anche il suono
                  <br />
                  è una forma di codice.
                </h2>
                <p className="music-description">
                  La musica non è rimasta fuori dal mio percorso: è il modo
                  speciale in cui si incontrano studio e creatività. Conosco
                  Python e mi interessa come il suono possa essere analizzato,
                  trasformato e generato attraverso la programmazione.
                </p>
                <div className="tag-list music-tags">
                  <span>Python</span>
                  <span>Suono digitale</span>
                  <span>Produzione musicale</span>
                  <span>Ableton Live</span>
                </div>
              </div>
              <div className="sound-art" aria-label="Illustrazione di un'onda sonora">
                <div className="sound-orbit sound-orbit-one" />
                <div className="sound-orbit sound-orbit-two" />
                <div className="waveform" aria-hidden="true">
                  {[18, 30, 45, 24, 55, 37, 69, 43, 82, 50, 95, 62, 78, 42, 68, 34, 53, 27, 44, 20, 32, 16, 25].map(
                    (height, index) => (
                      <span key={index} style={{ "--bar-height": `${height}%` }} />
                    ),
                  )}
                </div>
                <img
                  className="music-mark"
                  src={profileImage}
                  alt=""
                  aria-hidden="true"
                />
                <span className="sound-caption">frequenza / forma / emozione</span>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contatti">
          <div className="contact-copy">
            <div className="section-label">
              <span>05</span> / CONTATTI
            </div>
            <h2>Hai un progetto in mente?</h2>
            <p>Mi fa piacere conoscere nuove idee e persone.</p>
            <nav className="social-links" aria-label="Seguimi sui social">
              {socialLinks.map((social) => (
                <a
                  className="social-link"
                  href={social.href}
                  key={social.label}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="social-icon">
                    <img src={social.icon} alt="" />
                  </span>
                  {social.label}
                </a>
              ))}
            </nav>
          </div>
          <div className="contact-links">
            <a className="button button-primary" href="mailto:giulio.salada@gmail.com">
              Scrivimi una mail <ArrowIcon />
            </a>
            <a
              className="contact-secondary"
              href="https://www.linkedin.com/in/giulio-salada-4b7a46284/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <ArrowIcon />
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark" href="#inizio">
          <span className="wordmark-mark">GS</span>
          <span>Giulio Salada</span>
        </a>
        <p>Software, suono e nuove idee.</p>
        <a href="https://github.com/JulsSal99">GitHub <ArrowIcon /></a>
        <span className="copyright">© {new Date().getFullYear()}</span>
      </footer>
    </>
  );
}

export default App;
