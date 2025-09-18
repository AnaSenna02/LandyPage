// import React from 'react'
import React from 'react';
import SpeakerCard from './components/SpeakerCard'; 

function App() {
  
  
  const adaLovelaceBio = "Ada Lovelace foi uma matemática inglesa que desenvolveu o primeiro algoritmo para ser processado por uma máquina, tornando-se a primeira programadora de computadores. Nascida em 1815, ela traduziu um artigo sobre a Máquina Analítica de Charles Babbage e acrescentou notas que descreveram o primeiro programa de computador. Lovelace também previu que os computadores poderiam processar informações além de cálculos, como música.";
  const alanTuringBio = "Alan Turing (1912-1954) foi um matemático britânico, pioneiro em computação e inteligência artificial, considerado o pai da ciência da computação. Durante a Segunda Guerra Mundial, ajudou a decifrar o código da máquina Enigma, acelerando o fim da guerra. Criou a Máquina de Turing e o Teste de Turing. Condenado por homossexualidade em 1952, sofreu castração química e faleceu em 1954 por envenenamento. Recebeu um pedido de desculpas póstumo e perdão da Rainha Elizabeth II em 2013.";
  const graceHopperBio = "Grace Hopper (1906–1992) foi uma pioneira da computação e oficial da Marinha dos EUA. Conhecida por inventar o primeiro compilador e desenvolver a linguagem FLOW-MATIC, que deu base ao COBOL. Formada em Matemática pela Universidade de Yale, trabalhou com computadores como o Mark I e UNIVAC, tornando a programação mais acessível. Sua carreira influente e inovações são lembradas até hoje, e ela foi a primeira mulher a receber a Medalha Nacional de Tecnologia.";

// ...existing code...
return (
  <>
    <h1>Palestrantes</h1>
    <div className="speakers-container">
      <SpeakerCard 
        name="Ada Lovelace"
        title="Matemática e Escritora"
        imageUrl="https://tm.ibxk.com.br/2025/01/16/16113051009056.png?ims=fit-in/800x500/filters:quality(70)"
        biography={adaLovelaceBio}
      />
      <SpeakerCard 
        name="Alan Turing"
        title="Cientista da Computação"
        imageUrl="https://s1.static.brasilescola.uol.com.br/img/2019/09/alan-turing-be.jpg"
        biography={alanTuringBio}
      />
      <SpeakerCard 
        name="Grace Hopper"
        title="Almirante e Cientista da Computação"
        imageUrl="https://www.womenshistory.org/sites/default/files/images/2018-07/Hopper-3%20square.jpg"
        biography={graceHopperBio}
      />
    </div>
  </>
);

}

export default App;
