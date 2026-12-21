import Icon from '../ui/Icon.jsx'

const services = [
  {
    title: 'Vous cherchez',
    description:
      'On déniche le lieu qui coche vos critères, et surtout celui qui provoque quelque chose.',
    href: '#biens',
    linkLabel: 'Découvrir nos biens',
  },
  {
    title: 'Vous transformez',
    description:
      'On imagine un intérieur singulier, harmonieux et profondément fait pour vous.',
    href: '#interieurs',
    linkLabel: 'Découvrir nos intérieurs',
  },
  {
    title: 'Vous vous lancez',
    description:
      'On est là à chaque étape, du premier rendez-vous aux dernières finitions.',
    href: '#contact',
    linkLabel: 'Prendre rendez-vous',
  },
]

function ServicesSection() {
  return (
    <section className="services">
      <p className="eyebrow light-eyebrow">
        <span /> UN PROJET, À VOTRE IMAGE
      </p>
      <h2>Un peu, beaucoup,<br /><em>passionnément accompagné.</em></h2>
      <div className="service-grid">
        {services.map((service, index) => (
          <article key={service.title}>
            <span className="service-index">0{index + 1}</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <a href={service.href} aria-label={service.linkLabel}>
              <Icon name="arrow" size={18} />
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ServicesSection
