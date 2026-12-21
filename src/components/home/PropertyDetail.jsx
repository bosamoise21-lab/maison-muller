import Icon from '../ui/Icon.jsx'

function PropertyDetail({ property }) {
  const message = encodeURIComponent(
    `Bonjour Maison MULLER, je souhaite visiter le bien "${property.title}" situé à ${property.location}.`,
  )

  return (
    <section className="property-detail section-shell">
      <a className="detail-back" href="#biens">
        <span aria-hidden="true">←</span> Retour aux biens
      </a>

      <div className="detail-heading">
        <div>
          <p className="eyebrow"><span /> {property.location}</p>
          <h1>{property.title}</h1>
        </div>
        <strong>{property.price.toLocaleString('fr-FR')} USD</strong>
      </div>

      <div className="detail-gallery">
        {property.gallery.map((image, index) => (
          <img
            key={image}
            className={index === 0 ? 'detail-main-image' : ''}
            src={image}
            alt={`${property.title} — vue ${index + 1}`}
          />
        ))}
      </div>

      <div className="detail-content">
        <div>
          <p className="eyebrow"><span /> DESCRIPTION</p>
          <p className="detail-description">{property.description}</p>
        </div>
        <aside className="detail-summary">
          <h2>Caractéristiques</h2>
          <dl>
            <div><dt>Commune</dt><dd>{property.location}</dd></div>
            <div><dt>Type</dt><dd>{property.type}</dd></div>
            <div><dt>Surface</dt><dd>{property.surface}</dd></div>
            <div><dt>Chambres</dt><dd>{property.bedrooms}</dd></div>
            <div><dt>Salles de bain</dt><dd>{property.bathrooms}</dd></div>
          </dl>
          <a
            className="button button-dark detail-contact"
            href={`https://wa.me/243898530817?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Demander une visite <Icon name="arrow" size={17} />
          </a>
        </aside>
      </div>
    </section>
  )
}

export default PropertyDetail
