function Header() {
  return (
    <header className="site-header">
      <div className="brand">
        <span className="brand-mark">H</span>
        <div>
          <p className="brand-name">Hotel Mirage</p>
          <p className="brand-tag">Bien-être & élégance</p>
        </div>
      </div>
      <nav>
        <a href="#accueil">Accueil</a>
        <a href="#services">Services</a>
        <a href="#chambres">Chambres</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  )
}

export default Header;
