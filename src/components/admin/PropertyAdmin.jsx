import { useState } from 'react'

const emptyProperty = {
  title: '',
  location: 'Gombe',
  type: 'Appartement',
  price: '',
  details: '',
  tag: 'À découvrir',
  image: '',
  surface: '',
  bedrooms: '',
  bathrooms: '',
  description: '',
}

function PropertyAdmin({ properties, onChange }) {
  const [form, setForm] = useState(emptyProperty)
  const [editingId, setEditingId] = useState(null)
  const [message, setMessage] = useState('')

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  function startEditing(property) {
    setEditingId(property.id)
    setForm({
      ...emptyProperty,
      ...property,
      price: String(property.price),
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function cancelEditing() {
    setEditingId(null)
    setForm(emptyProperty)
  }

  function saveProperty(event) {
    event.preventDefault()
    const price = Number(form.price)
    const nextProperty = {
      ...form,
      id: editingId || Math.max(0, ...properties.map((item) => item.id)) + 1,
      price,
      surface: form.surface || form.details,
      gallery: form.gallery?.length
        ? form.gallery
        : [form.image, form.image, form.image].filter(Boolean),
    }

    const nextProperties = editingId
      ? properties.map((item) => item.id === editingId ? nextProperty : item)
      : [...properties, nextProperty]

    onChange(nextProperties)
    setMessage(editingId ? 'Bien modifié.' : 'Bien ajouté.')
    cancelEditing()
  }

  function deleteProperty(id) {
    if (!window.confirm('Supprimer définitivement ce bien ?')) return
    onChange(properties.filter((item) => item.id !== id))
    setMessage('Bien supprimé.')
  }

  return (
    <section className="admin section-shell">
      <div className="admin-heading">
        <div>
          <p className="eyebrow"><span /> CMS LOCAL</p>
          <h1>Gestion des biens</h1>
        </div>
        <a className="text-link" href="#accueil">Voir le site</a>
      </div>

      {message && <p className="admin-message" role="status">{message}</p>}

      <form className="admin-form" onSubmit={saveProperty}>
        <h2>{editingId ? 'Modifier le bien' : 'Ajouter un bien'}</h2>
        <div className="admin-fields">
          <label>Titre<input name="title" value={form.title} onChange={updateField} required /></label>
          <label>Commune<input name="location" value={form.location} onChange={updateField} required /></label>
          <label>Type
            <select name="type" value={form.type} onChange={updateField}>
              <option>Appartement</option>
              <option>Maison</option>
              <option>Terrain</option>
              <option>Bureau</option>
            </select>
          </label>
          <label>Prix USD<input name="price" type="number" min="0" value={form.price} onChange={updateField} required /></label>
          <label>Résumé<input name="details" value={form.details} onChange={updateField} placeholder="3 pièces · 78 m²" /></label>
          <label>Étiquette<input name="tag" value={form.tag} onChange={updateField} /></label>
          <label>URL de l’image<input name="image" type="url" value={form.image} onChange={updateField} required /></label>
          <label>Surface<input name="surface" value={form.surface} onChange={updateField} /></label>
          <label>Chambres<input name="bedrooms" value={form.bedrooms} onChange={updateField} /></label>
          <label>Salles de bain<input name="bathrooms" value={form.bathrooms} onChange={updateField} /></label>
        </div>
        <label>Description
          <textarea name="description" value={form.description} onChange={updateField} rows="5" />
        </label>
        <div className="admin-actions">
          <button className="button button-dark" type="submit">
            {editingId ? 'Enregistrer' : 'Ajouter'}
          </button>
          {editingId && (
            <button className="admin-cancel" type="button" onClick={cancelEditing}>
              Annuler
            </button>
          )}
        </div>
      </form>

      <div className="admin-list">
        <h2>Biens enregistrés ({properties.length})</h2>
        {properties.map((property) => (
          <article key={property.id} className="admin-list-item">
            <img src={property.image} alt="" />
            <div>
              <strong>{property.title}</strong>
              <span>{property.location} · {property.price.toLocaleString('fr-FR')} USD</span>
            </div>
            <button type="button" onClick={() => startEditing(property)}>Modifier</button>
            <button type="button" onClick={() => deleteProperty(property.id)}>Supprimer</button>
          </article>
        ))}
      </div>
    </section>
  )
}

export default PropertyAdmin
