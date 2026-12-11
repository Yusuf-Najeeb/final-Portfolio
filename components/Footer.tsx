export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <a className="wordmark" href="#top" aria-label="Back to top">
          <span className="monogram">NY</span>
          <span>NAJEEB YUSUF</span>
        </a>
        <nav aria-label="Footer navigation">
          <a href="#about">About</a>
          <a href="#expertise">Expertise</a>
          <a href="#work">Work</a>
          <a href="#writing">Writing</a>
        </nav>
        <div className="footer-socials">
          <a
            href="https://github.com/Najeeb-Yusuf"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
          <a
            href="https://www.linkedin.com/in/najeeb-yusuf-muhammad/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>
        <span className="footer-copy">© 2026 Najeeb Yusuf</span>
      </div>
    </footer>
  );
}
