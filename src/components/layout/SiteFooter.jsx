function SiteFooter() {
  return (
    <footer className="site-footer">
      <a className="wordmark footer-wordmark" href="#accueil">
        <span className="wordmark-icon" aria-hidden="true">
          M<span>.</span>
        </span>
        <span className="wordmark-copy">
          MAISON MULLER
          <small>IMMOBILIER · INTÉRIEURS</small>
        </span>
      </a>
      <p>Des lieux à vivre, des histoires à écrire.</p>
      <address className="footer-address">
        Limete, Kwela 49B, Nzadi, Kinshasa, RDC
      </address>
      <a className="footer-admin" href="#admin">Administration</a>
      <span>© 2026 Maison MULLER</span>
    </footer>
  )
}

export default SiteFooter
