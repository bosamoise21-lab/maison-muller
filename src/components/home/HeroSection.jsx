import Icon from '../ui/Icon.jsx'

function HeroSection() {
  return (
    <section className="hero" id="accueil">
      <img
        className="hero-image"
        src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=90"
        alt="Salon lumineux aux matières naturelles et aux lignes épurées"
      />
      <div className="hero-shade" />
      <div className="hero-content">
        <p className="eyebrow light-eyebrow"><span /> L’IMMOBILIER AUTREMENT</p>
        <h1>Un lieu à soi.<br /><em>Une vie à imaginer.</em></h1>
        <p className="hero-description">
          Des biens choisis avec soin, des intérieurs pensés pour vous. Et si
          votre prochaine histoire commençait ici&nbsp;?
        </p>
        <a className="button button-light" href="#biens">
          Trouver mon lieu <Icon name="arrow" size={18} />
        </a>
      </div>
      <div className="hero-caption">
        <span>01 — 03</span>
        <span>Des lieux qui ont quelque chose à raconter</span>
      </div>
      <div className="hero-side-note">Kinshasa · RD Congo</div>
    </section>
  )
}

export default HeroSection
