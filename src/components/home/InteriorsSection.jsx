import { projects } from '../../data/projects.js'
import Icon from '../ui/Icon.jsx'

function InteriorsSection() {
  return (
    <section className="interiors section-shell" id="interieurs">
      <div className="section-heading">
        <div>
          <p className="eyebrow"><span /> LES LIEUX PRENNENT VIE</p>
          <h2>Des intérieurs qui<br /><em>vous ressemblent.</em></h2>
        </div>
        <p className="section-aside">
          De la première esquisse au dernier coussin, nous imaginons des lieux
          singuliers, faits pour être vécus.
        </p>
      </div>
      <div className="project-grid">
        {projects.map((project, index) => (
          <a
            className={`project-card ${project.className}`}
            href="#contact"
            key={project.name}
          >
            <img src={project.image} alt={project.name} />
            <span className="project-number">0{index + 1}</span>
            <span className="project-caption">
              <span>
                <strong>{project.name}</strong>
                <small>{project.place}</small>
              </span>
              <span className="project-arrow">
                <Icon name="arrow" size={18} />
              </span>
            </span>
          </a>
        ))}
      </div>
      <a className="text-link projects-link" href="#contact">
        Voir tous nos projets <Icon name="arrow" size={17} />
      </a>
    </section>
  )
}

export default InteriorsSection
