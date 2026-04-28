function ChambreCard({ name, price, details }) {
  return (
    <article className="room-card">
      <div>
        <p className="room-name">{name}</p>
        <p className="room-price">{price}</p>
      </div>
      <p>{details}</p>
      <button type="button">Voir la chambre</button>
    </article>
  )
}

export default ChambreCard;
