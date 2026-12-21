import Icon from '../ui/Icon.jsx'

function PropertyCard({ property, isFavorite, onToggleFavorite }) {
  return (
    <article className="property-card">
      <div className="property-image-wrap">
        <img src={property.image} alt={property.title} />
        <span className="property-tag">{property.tag}</span>
        <button
          className={isFavorite ? 'favorite is-favorite' : 'favorite'}
          type="button"
          aria-label={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(property.id)}
        >
          <Icon name="heart" size={19} />
        </button>
      </div>
      <div className="property-info">
        <p className="property-location">
          <Icon name="pin" size={14} /> {property.location}
        </p>
        <h3>{property.title}</h3>
        <div className="property-meta">
          <span>{property.details}</span>
          <strong>{property.price.toLocaleString('fr-FR')} USD</strong>
        </div>
        <a className="property-link" href={`#bien/${property.id}`}>
          Voir le bien <Icon name="arrow" size={16} />
        </a>
      </div>
    </article>
  )
}

export default PropertyCard
