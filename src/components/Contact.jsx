function Contact() {
  return (
    <section id="contact" className="section-block contact-block">
      <div className="section-header">
        <p className="eyebrow">Contact</p>
        <h2>Réservez ou posez-nous vos questions</h2>
      </div>
      <div className="contact-grid">
        <div className="contact-details">
          <p>Hotel Mirage</p>
          <p>12 Rue des Lumières, 75001 Paris</p>
          <p>contact@hotel-mirage.example</p>
          <p>+33 1 23 45 67 89</p>
        </div>
        <form className="contact-form">
          <label>
            Nom
            <input type="text" placeholder="Votre nom" />
          </label>
          <label>
            Email
            <input type="email" placeholder="votre@email.com" />
          </label>
          <label>
            Message
            <textarea placeholder="Votre message" rows="4" />
          </label>
          <button type="submit">Envoyer</button>
        </form>
      </div>
    </section>
  )
}

export default Contact;
