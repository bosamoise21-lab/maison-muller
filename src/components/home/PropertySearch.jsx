import Icon from '../ui/Icon.jsx'

function PropertySearch({ filters, onFilterChange, locations }) {
  return (
    <section className="search-wrap" aria-label="Rechercher un bien">
      <div className="search-intro">
        <span className="search-mark"><Icon name="pin" size={21} /></span>
        <div>
          <strong>Le bon endroit</strong>
          <small>commence par une envie</small>
        </div>
      </div>
      <label className="search-field">
        <span>Où ?</span>
        <select
          value={filters.location}
          onChange={(event) => onFilterChange('location', event.target.value)}
          aria-label="Choisir une ville"
        >
          <option>Toutes les villes</option>
          {locations.map((location) => (
            <option key={location}>{location}</option>
          ))}
        </select>
      </label>
      <label className="search-field">
        <span>Quel lieu ?</span>
        <select
          value={filters.propertyType}
          onChange={(event) => onFilterChange('propertyType', event.target.value)}
          aria-label="Choisir un type de bien"
        >
          <option>Tous les biens</option>
          <option>Appartement</option>
          <option>Maison</option>
        </select>
      </label>
      <label className="search-field">
        <span>Quel budget ?</span>
        <select
          value={filters.maxPrice}
          onChange={(event) => onFilterChange('maxPrice', event.target.value)}
          aria-label="Choisir un budget maximum"
        >
          <option value="Tous les budgets">Tous les budgets</option>
          <option value="200000">Jusqu’à 200 000 USD</option>
          <option value="350000">Jusqu’à 350 000 USD</option>
          <option value="500000">Jusqu’à 500 000 USD</option>
        </select>
      </label>
      <a className="search-button" href="#biens" aria-label="Voir les biens">
        <Icon name="arrow" size={21} />
      </a>
    </section>
  )
}

export default PropertySearch
