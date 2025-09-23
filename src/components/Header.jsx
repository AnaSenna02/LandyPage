import React from 'react';


function Header() {
  return (
    <header className="sticky-top">
      <div className="header-container">
        <img src="../src/image/logonutri.png" alt="Logo Nutrição Saudável" className="logo"/>
        
        <button className="menu-toggle" aria-label="Abrir menu">
          ☰
        </button>

        <nav className="nav-desktop">
          <ul className="nav-menu">
            <li><a href="#sobre">Sobre</a></li>
            <li><a href="#beneficios">Benefícios</a></li>
            <li><a href="#agenda">Agenda</a></li>
            <li><a href="#equipe">Equipe</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;