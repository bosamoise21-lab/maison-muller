import { useState } from 'react'
import Icon from '../ui/Icon.jsx'

function ContactSection() {
  const [requestSent, setRequestSent] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  async function submitRequest(event) {
    event.preventDefault()
    setIsSubmitting(true)
    setSubmitError('')
    setRequestSent(false)

    const form = event.currentTarget
    const formData = new FormData(form)
    formData.set('form-name', 'contact')

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData).toString(),
      })

      if (!response.ok) {
        throw new Error('Le formulaire n’a pas pu être envoyé.')
      }

      setRequestSent(true)
      form.reset()
    } catch (error) {
      setSubmitError(error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="contact section-shell" id="contact">
      <div className="contact-copy">
        <p className="eyebrow"><span /> ON FAIT CONNAISSANCE ?</p>
        <h2>Tout commence<br />par <em>une conversation.</em></h2>
        <p className="body-copy">
          Racontez-nous ce que vous avez en tête. On vous répond avec des idées,
          des conseils et un premier rendez-vous autour d’un café.
        </p>
        <a className="contact-email" href="mailto:moisebosa21@email.com.fr">
          moisebosa21@email.com.fr <Icon name="arrow" size={17} />
        </a>
        <address className="contact-address">
          Limete, Kwela 49B, Nzadi, Kinshasa, RDC
        </address>
      </div>
      <form
        className="contact-form"
        name="contact"
        method="POST"
        data-netlify="true"
        data-netlify-honeypot="bot-field"
        onSubmit={submitRequest}
      >
        <input type="hidden" name="form-name" value="contact" />
        <p className="honeypot" aria-hidden="true">
          <label>
            Ne pas remplir
            <input name="bot-field" tabIndex="-1" />
          </label>
        </p>
        <label>
          Votre prénom
          <input
            name="name"
            type="text"
            placeholder="Comment vous appelez-vous ?"
            required
          />
        </label>
        <label>
          Votre adresse e-mail
          <input
            name="email"
            type="email"
            placeholder="vous@exemple.fr"
            required
          />
        </label>
        <label>
          Ce qui vous amène
          <select name="project" defaultValue="" required>
            <option value="" disabled>Choisissez votre projet</option>
            <option>Je cherche un bien</option>
            <option>Je souhaite repenser mon intérieur</option>
            <option>J’aimerais simplement échanger</option>
          </select>
        </label>
        <button className="button button-dark" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Envoi en cours…' : 'Demander un rendez-vous'}
          <Icon name="arrow" size={17} />
        </button>
        {requestSent && (
          <p className="form-success" role="status">
            Merci pour votre message ! Nous revenons vers vous très bientôt.
          </p>
        )}
        {submitError && (
          <p className="form-error" role="alert">
            {submitError} Veuillez réessayer ou nous écrire sur WhatsApp.
          </p>
        )}
      </form>
    </section>
  )
}

export default ContactSection
