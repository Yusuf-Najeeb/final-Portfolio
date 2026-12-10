type HeaderProps = { scrolled: boolean };
export default function Header({ scrolled }: HeaderProps) {
  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <a className="wordmark" href="#top" aria-label="Yusuf Najeeb home">
        <span className="monogram">YN</span>
        <span>YUSUF NAJEEB</span>
      </a>
      <nav className="desktop-nav" aria-label="Primary navigation">
        <a href="#about">About</a>
        <a href="#expertise">Expertise</a>
        <a href="#work">Work</a>
        <a href="#writing">Writing</a>
      </nav>
      <a className="header-cta" href="mailto:yusnaj21@gmail.com">
        Start a conversation <span>↗</span>
      </a>
    </header>
  );
}
