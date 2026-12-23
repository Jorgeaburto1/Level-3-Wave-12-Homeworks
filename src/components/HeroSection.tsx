import './HeroSection.css';  
   
const HeroSection  = () => {
  return (
    <section className="hero">
      {/* Botones de arriba a la derecha */}
      <div className="hero-auth">
        <button className="btn-signin">Sign In</button>
        <button className="btn-signup">Sign Up</button>
      </div>

      {/* Imágenes decorativas en las esquinas (alt vacío porque son decoración) */}
      <img src="/images/popcorn.png" alt="" className="hero-deco deco-popcorn" />
      <img src="/images/phone-chips.png" alt="" className="hero-deco deco-phone" />
      <img src="/images/tacos.png" alt="" className="hero-deco deco-tacos" />

      {/* Contenido central */}
      <div className="hero-content">
        <p className="hero-logo">DOORDASH</p>
        <h1 className="hero-title">$0 delivery fee on first order</h1>
        <p className="hero-subtitle">Other fees apply</p>

        {/* Barra de dirección */}
        <div className="hero-search">
          <span>📍</span>
          <input type="text" placeholder="Enter delivery address" />
          <button className="hero-search-btn">→</button>
        </div>

        {/* Botones debajo de la barra */}
        <div className="hero-options">
          <button className="hero-pill">👤 Sign in for saved address</button>
          <button className="hero-pill">➤ Use current Location</button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;      