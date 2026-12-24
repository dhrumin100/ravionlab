import { site } from '@/lib/site';

export default function SiteFooter() {
  return (
    <footer className="foot dark">
      <div className="wrap foot-in">
        <p>© 2026 {site.name}</p>
        <nav aria-label="Footer">
          <a href="/privacy">Privacy policy</a>
          {site.linkedin && <a href={site.linkedin}>LinkedIn</a>}
          <a href={site.x}>X</a>
          <a href={site.github}>GitHub</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </nav>
      </div>
    </footer>
  );
}
