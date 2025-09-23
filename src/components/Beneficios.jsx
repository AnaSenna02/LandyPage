import React from 'react';


function Beneficios() {
  const beneficios = [
    {
      icon: "../src/image/energia.png",
      titulo: "Mais Energia",
      descricao: "Alimentos nutritivos fornecem energia sustentável para o seu dia a dia."
    },
    {
      icon: "../src/image/saude-mental.png",
      titulo: "Saúde Mental",
      descricao: "Uma dieta balanceada melhora o humor e a função cognitiva."
    },
    {
      icon: "../src/image/prevencao-de-doenca.png",
      titulo: "Prevenção de Doenças",
      descricao: "Reduza o risco de doenças crônicas com alimentação adequada."
    }
  ];

  return (
    <section id="beneficios" className="beneficios-section">
      <div className="container">
        <h2 className="section-title">Benefícios da Nutrição Saudável</h2>
        <div className="beneficios-grid">
          {beneficios.map((beneficio, index) => (
            <div key={index} className="beneficio-card">
              <img src={beneficio.icon} alt={beneficio.titulo} className="beneficio-icon"/>
              <h3 className="beneficio-titulo">{beneficio.titulo}</h3>
              <p className="beneficio-descricao">{beneficio.descricao}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Beneficios;