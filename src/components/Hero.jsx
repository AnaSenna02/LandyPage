import React from 'react';

function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-content">
        <image src="../src/image/papeldeparede.jpg" alt="Logo Nutrição Saudável" className="hero-logo"/>
        <h1 className="hero-title">Nutrição Saudável</h1>
        <p className="hero-subtitle">Transforme sua vida com uma alimentação equilibrada e saudável.</p>
        <a href="#formulario" className="hero-button">Inscreva-se</a>
      </div>
    </section>
  );
}

export default Hero;