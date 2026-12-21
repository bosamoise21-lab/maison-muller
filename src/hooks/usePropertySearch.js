import { useMemo, useState } from 'react'
const initialFilters = {
  location: 'Toutes les villes',
  propertyType: 'Tous les biens',
  maxPrice: 'Tous les budgets',
}

export function usePropertySearch(properties = []) {
  const [filters, setFilters] = useState(initialFilters)

  const filteredProperties = useMemo(
    () =>
      properties.filter((property) => {
        const matchesLocation =
          filters.location === 'Toutes les villes' ||
          property.location.includes(filters.location)
        const matchesType =
          filters.propertyType === 'Tous les biens' ||
          property.type === filters.propertyType
        const matchesPrice =
          filters.maxPrice === 'Tous les budgets' ||
          property.price <= Number(filters.maxPrice)

        return matchesLocation && matchesType && matchesPrice
      }),
    [filters, properties],
  )

  function setFilter(name, value) {
    setFilters((currentFilters) => ({
      ...currentFilters,
      [name]: value,
    }))
  }

  function resetFilters() {
    setFilters(initialFilters)
  }

  return { filters, setFilter, resetFilters, filteredProperties }
}
