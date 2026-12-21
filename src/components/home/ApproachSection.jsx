import Icon from '../ui/Icon.jsx'

function ApproachSection() {
  return (
    <section className="manifesto" id="approche">
      <div className="manifesto-image">
        <img
          src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85"
          alt="Détail d’un intérieur chaleureux, composé de matières naturelles"
        />
        <div className="manifesto-stamp">BIEN<br />CHEZ<br />SOI</div>
      </div>
      <div className="manifesto-copy">
        <p className="eyebrow"><span /> PLUS QU’UNE ADRESSE</p>
        <h2>
          On ne cherche pas<br />
          des mètres carrés.<br />
          <em>On cherche un sentiment.</em>
        </h2>
        <p className="body-copy">
          Un rayon de soleil au bon endroit. Une pièce où l’on se retrouve. Un
          quartier qui nous ressemble. Nous croyons qu’un lieu de vie se choisit
          avec la tête, mais aussi avec le cœur.
        </p>
        <a className="text-link" href="#contact">
          Découvrir notre approche <Icon name="arrow" size={17} />
        </a>
        <div className="manifesto-signature">M<span>.</span></div>
      </div>
    </section>
  )
}

export default ApproachSection
