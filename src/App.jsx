import "./App.css";
import SpeakerCard from "./components/SpeakerCard";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Sobre from "./components/Sobre";
import Beneficios from "./components/Beneficios";
import Agenda from "./components/Agenda";
import Footer from "./components/Footer";

function App() {
  const speakersData = [
    {
      id: 1,
      name: "Dra. Ana Oliveira",
      title: "Especialista em Nutrição Clínica e Esportiva",
      imageUrl: "../src/image/AnaOliveira.jpeg",
      bio: "Especialista em nutrição clínica e esportiva com mais de 10 anos de experiência."
    },
    {
      id: 2,
      name: "Dr. Carlos Mendes",
      title: "Nutricionista Funcional",
      imageUrl: "../src/image/Carlos.jpg",
      bio: "Referência em nutrição funcional e saúde intestinal."
    },
    {
      id: 3,
      name: "Dra. Beatriz Santos",
      title: "Especialista em Nutrição Infantil",
      imageUrl: "../src/image/Beatriz.jpg",
      bio: "Especialista em nutrição infantil e gestacional."
    }
  ];

  return (
    <div className="App">
      <Header />
      
      <main>
        <Hero />
        <Sobre />
        <Beneficios />
        <Agenda />
        
        <section id="equipe" className="equipe-section">
          <div className="container">
            <h2 className="section-title">Nossa Equipe</h2>
            <div className="palestrantes">
              {speakersData.map((speaker) => (
                <SpeakerCard
                  key={speaker.id}
                  name={speaker.name}
                  title={speaker.title}
                  imageUrl={speaker.imageUrl}
                  bio={speaker.bio}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;