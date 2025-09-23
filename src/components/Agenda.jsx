import React from 'react';

function Agenda() {
  const agendaItems = [
    { hora: "09:00", atividade: "Alimentação e Saúde Mental" },
    { hora: "11:00", atividade: "Nutrição Funcional na Prática" },
    { hora: "14:00", atividade: "Suplementação Inteligente" },
    { hora: "16:00", atividade: "Como Prevenir Doenças com a Alimentação" }
  ];

  return (
    <section id="agenda" className="agenda-section">
      <div className="container">
        <h2 className="section-title">Agenda do Dia</h2>
        <div className="agenda-grid">
          {agendaItems.map((item, index) => (
            <div key={index} className="agenda-item">
              <strong className="agenda-hora">{item.hora}</strong>
              <p className="agenda-atividade">{item.atividade}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Agenda;