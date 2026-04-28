import ServiceCard from './ServiceCard.jsx'

function Services({ items }) {
  return (
    <section id="services" className="section-block">
      <div className="section-header">
        <p className="eyebrow">Nos Services</p>
        <h2>Tout pour un séjour parfait</h2>
      </div>
      <div className="service-grid">
        {items.map((service) => (
          <ServiceCard
            key={service.title}
            icon={service.icon}
            title={service.title}
            description={service.description}
          />
        ))}
      </div>
    </section>
  )
}

export default Services;
