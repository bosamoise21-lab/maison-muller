import { useState } from 'react'
import Icon from '../ui/Icon.jsx'
import PropertyCard from './PropertyCard.jsx'

function PropertyListings({ properties, onResetFilters }) {
  const [favorites, setFavorites] = useState([])

  function toggleFavorite(id) {
    setFavorites((currentFavorites) =>
      currentFavorites.includes(id)
        ? currentFavorites.filter((favorite) => favorite !== id)
        : [...currentFavorites, id],
    )
  }

  return (
    <section className="listings section-shell" id="biens">
      <div className="section-heading">
        <div>
          <p className="eyebrow"><span /> NOS ADRESSES DU MOMENT</p>
          <h2>Un coup de cœur<br /><em>vous attend.</em></h2>
        </div>
        <a className="text-link" href="#contact">
          Tous nos biens <Icon name="arrow" size={17} />
        </a>
      </div>
      {properties.length > 0 ? (
        <div className="property-grid">
          {properties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              isFavorite={favorites.includes(property.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>Aucun bien ne correspond à ces critères pour le moment.</p>
          <button type="button" className="text-link" onClick={onResetFilters}>
            Effacer les filtres <Icon name="arrow" size={17} />
          </button>
        </div>
      )}
    </section>
  )
}

export default PropertyListings
