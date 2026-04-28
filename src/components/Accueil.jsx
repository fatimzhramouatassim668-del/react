function Accueil() {
  return (
    <section id="accueil" className="hero-section">
      <div className="hero-copy">
        <p className="eyebrow">Hôtel fictif</p>
        <h1>Un séjour raffiné au cœur de Paris</h1>
        <p>
          Découvrez un lieu confortable, chaleureux et moderne, idéal pour les
          voyageurs en quête de repos et de découvertes.
        </p>
        <div className="hero-highlights">
          <span>Petit-déjeuner inclus</span>
          <span>Wi-Fi offert</span>
          <span>Réservation flexible</span>
        </div>
      </div>
      <div className="hero-image">
        <div className="hero-panel">
          <p>Suite Deluxe</p>
          <span>Vue sur jardin, lit king-size, balcon privé</span>
        </div>
      </div>
    </section>
  )
}

export default Accueil;
