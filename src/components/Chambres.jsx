import ChambreCard from './ChambreCard.jsx'

function Chambres({ items }) {
  return (
    <section id="chambres" className="section-block section-alt">
      <div className="section-header">
        <p className="eyebrow">Nos Chambres</p>
        <h2>Choisissez le confort qui vous ressemble</h2>
      </div>
      <div className="room-grid">
        {items.map((room) => (
          <ChambreCard
            key={room.name}
            name={room.name}
            price={room.price}
            details={room.details}
          />
        ))}
      </div>
    </section>
  )
}

export default Chambres;
