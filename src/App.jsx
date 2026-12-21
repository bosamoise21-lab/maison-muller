import { useEffect, useState } from 'react'
import SiteFooter from './components/layout/SiteFooter.jsx'
import SiteHeader from './components/layout/SiteHeader.jsx'
import ApproachSection from './components/home/ApproachSection.jsx'
import ContactSection from './components/home/ContactSection.jsx'
import HeroSection from './components/home/HeroSection.jsx'
import InteriorsSection from './components/home/InteriorsSection.jsx'
import PropertyListings from './components/home/PropertyListings.jsx'
import PropertySearch from './components/home/PropertySearch.jsx'
import ServicesSection from './components/home/ServicesSection.jsx'
import { usePropertySearch } from './hooks/usePropertySearch.js'
import WhatsAppButton from './components/ui/WhatsAppButton.jsx'
import PropertyDetail from './components/home/PropertyDetail.jsx'
import { properties } from './data/properties.js'
import PropertyAdmin from './components/admin/PropertyAdmin.jsx'
import AdminLogin from './components/admin/AdminLogin.jsx'
import './App.css'

function App() {
  const [activePropertyId, setActivePropertyId] = useState(
    () => window.location.hash.match(/^#bien\/(\d+)$/)?.[1],
  )
  const [isAdmin, setIsAdmin] = useState(
    () => window.location.hash === '#admin',
  )
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => sessionStorage.getItem('maison-muller-admin') === 'authenticated',
  )
  const [siteProperties, setSiteProperties] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('maison-muller-properties')) || properties
    } catch {
      return properties
    }
  })

  useEffect(() => {
    function updateRoute() {
      setActivePropertyId(
        window.location.hash.match(/^#bien\/(\d+)$/)?.[1],
      )
      setIsAdmin(window.location.hash === '#admin')
      if (window.location.hash !== '#admin') {
        setIsAuthenticated(
          sessionStorage.getItem('maison-muller-admin') === 'authenticated',
        )
      }
    }

    window.addEventListener('hashchange', updateRoute)
    return () => window.removeEventListener('hashchange', updateRoute)
  }, [])

  const { filters, setFilter, resetFilters, filteredProperties } =
    usePropertySearch(siteProperties)
  const locations = [
    'Bandalungwa',
    'Barumbu',
    'Bumbu',
    'Gombe',
    'Kalamu',
    'Kasa-Vubu',
    'Kimbanseke',
    'Kinshasa',
    'Kintambo',
    'Kisenso',
    'Lemba',
    'Limete',
    'Lingwala',
    'Makala',
    'Maluku',
    'Masina',
    'Matete',
    'Mont-Ngafula',
    'Ngaba',
    'Ngaliema',
    'Ndjili',
    'Nsele',
    'Selembao',
    'Tshangu',
  ]

  if (activePropertyId) {
    const property = siteProperties.find(
      (item) => item.id === Number(activePropertyId),
    )

    if (property) {
      return (
        <main>
          <SiteHeader />
          <PropertyDetail property={property} />
          <SiteFooter />
          <WhatsAppButton />
        </main>
      )
    }
  }

  if (isAdmin) {
    return (
      <main>
        <SiteHeader />
        {isAuthenticated ? (
          <>
            <PropertyAdmin
              properties={siteProperties}
              onChange={(nextProperties) => {
                localStorage.setItem(
                  'maison-muller-properties',
                  JSON.stringify(nextProperties),
                )
                setSiteProperties(nextProperties)
              }}
            />
            <button
              className="admin-logout"
              type="button"
              onClick={() => {
                sessionStorage.removeItem('maison-muller-admin')
                setIsAuthenticated(false)
              }}
            >
              Se déconnecter
            </button>
          </>
        ) : (
          <AdminLogin onLogin={() => setIsAuthenticated(true)} />
        )}
        <SiteFooter />
      </main>
    )
  }

  return (
    <main>
      <SiteHeader />
      <HeroSection />
      <PropertySearch
        filters={filters}
        onFilterChange={setFilter}
        locations={locations}
      />
      <PropertyListings
        properties={filteredProperties}
        onResetFilters={resetFilters}
      />
      <ApproachSection />
      <InteriorsSection />
      <ServicesSection />
      <ContactSection />
      <SiteFooter />
      <WhatsAppButton />
    </main>
  )
}

export default App
