'use client';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__in">
        <span className="footer__t">© 2026 Rishi Padala. Designed &amp; built with intent.</span>
        <a href="#" className="footer__top" data-hover onClick={(e) => {
          e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' });
        }}>Back to Top ↑</a>
      </div>
    </footer>
  );
}
