import { useState } from 'react';

function SpeakerCard({ name, title, imageUrl, bio }) {
    const [isDetailsVisible, setIsDetailsVisible] = useState(false);

    const toggleDetails = () => { // Função para alternar a visibilidade dos detalhes
        setIsDetailsVisible((prev) => !prev); // Alterna o estado anterior - PREV é o estado anterior
    }
    

    return (
        <div className="speaker-card">
            <img src={imageUrl} alt={name}/>
            <h2>{name}</h2>
            <p className='titulo'>{title}</p>

            <button onClick={toggleDetails}> 
                {isDetailsVisible ? 'Ocultar Detalhes' : 'Ver Detalhes'} {/* // Texto do botão muda conforme o estado */}
            </button>

            {isDetailsVisible && ( // Renderiza a biografia apenas se isDetailsVisible for true
                <p>{bio}</p>
                )
            }
        </div>
    );
} 

export default SpeakerCard;