type BackToTopProps = { visible: boolean };
export default function BackToTop({ visible }: BackToTopProps) {
  return (
    <a
      className={`back-to-top ${visible ? "is-visible" : ""}`}
      href="#top"
      aria-label="Back to top"
    >
      <span>↑</span> Top
    </a>
  );
}
