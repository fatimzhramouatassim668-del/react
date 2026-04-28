import Header from './components/Header.jsx'
import Accueil from './components/Accueil.jsx'
import Services from './components/Services.jsx'
import Chambres from './components/Chambres.jsx'
import Contact from './components/Contact.jsx'
import './App.css'

const services = [
  {
    title: 'Spa & Bien-être',
    description: 'Massages, sauna et détente dans un espace entièrement équipé.',
    icon: '🧖‍♀️',
  },
  {
    title: 'Restaurant',
    description: 'Cuisine française créative avec menu du terroir et options végétariennes.',
    icon: '🍽️',
  },
  {
    title: 'Piscine & Fitness',
    description: 'Piscine intérieure chauffée, salle de sport et cours de yoga.',
    icon: '🏊‍♂️',
  },
  {
    title: 'Conciergerie 24h',
    description: 'Service personnalisé pour excursions, réservations et transferts.',
    icon: '🛎️',
  },
  {
    title: 'Wifi haut débit',
    description: 'Connexion rapide partout dans l’hôtel et dans les chambres.',
    icon: '📶',
  },
  {
    title: 'Parking privé',
    description: 'Place sécurisée pour votre véhicule avec service voiturier.',
    icon: '🚗',
  },
]

const chambres = [
  {
    name: 'Suite Deluxe',
    price: 'À partir de 220€/nuit',
    details: 'Grande suite avec balcon, literie king-size et salle de bain spa.',
  },
  {
    name: 'Chambre Standard',
    price: 'À partir de 120€/nuit',
    details: 'Chambre confortable avec lit queen-size et vue sur la ville.',
  },
  {
    name: 'Chambre Supérieure',
    price: 'À partir de 160€/nuit',
    details: 'Chambre spacieuse avec coin salon et service théière.',
  },
]

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Accueil />
        <Services items={services} />
        <Chambres items={chambres} />
        <Contact />
      </main>
      <footer className="site-footer">
        <p>Hotel Mirage - site vitrine créé avec React</p>
      </footer>
    </div>
  )
}

export default App
