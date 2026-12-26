type HeaderProps = { scrolled: boolean };
export default function Header({ scrolled }: HeaderProps) {
  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <a className="wordmark" href="#top" aria-label="Najeeb Yusuf home">
        <span className="monogram">NY</span>
        <span>NAJEEB YUSUF</span>
      </a>
      <nav className="desktop-nav" aria-label="Primary navigation">
        <a href="#about">About</a>
        <a href="#expertise">Expertise</a>
        <a href="#work">Work</a>
        <a href="#writing">Writing</a>
      </nav>
      <a className="header-cta" href="#contact">
        Let&apos;s talk <span>↗</span>
      </a>
    </header>
  );
}
