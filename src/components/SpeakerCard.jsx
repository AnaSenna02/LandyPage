import React, { useState } from 'react';
import '../App.css'; 


const SpeakerCard = ({ name, title, imageUrl, biography }) => {
  const [isDetailsVisible, setIsDetailsVisible] = useState(false);

  const handleToggleDetails = () => {
    setIsDetailsVisible(!isDetailsVisible);
  };

  return (
    <div className="speaker-card">
      <img src={imageUrl} alt={name} className="image" />
      <h2>{name}</h2>
      <h3>{title}</h3>

      {/* Botão que, ao ser clicado, chama a função para mudar o estado */}
      <button className="button-ver-esconder-detalhes" onClick={handleToggleDetails}>
        {isDetailsVisible ? 'Esconder Detalhes' : 'Ver Detalhes'}
      </button>

      {/*A biografia só é mostrada se isDetailsVisible for verdadeiro */}
      {isDetailsVisible && <p>{biography}</p>}
    </div>
  );
};

export default SpeakerCard;