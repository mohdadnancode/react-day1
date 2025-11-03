import Header from './header.jsx'
import Footer from './footer.jsx'
import Card from './card.jsx'

import profile1 from './assets/profile1.jpeg'
import profile2 from './assets/profile2.jpg'
import profile3 from './assets/profile3.jpg'

function App() {

  const cards = [
    {
      profile: profile1,
      title: "GamerX",
      text: "I make Gaming Content and love competitive games.",
      buttonLabel: "SUBSCRIBE",
      youtubeLink: "https://www.youtube.com/@Musashi-og"
    },
    {
      profile: profile2,
      title: "Blind Psycho",
      text: "I explore story-based games and open-world adventures.",
      buttonLabel: "SUBSCRIBE",
      youtubeLink: "https://youtube.com/@blindpsycho?si=2XfANX9IUXHGNxze"
    },
    {
      profile: profile3,
      title: "Kaztro",
      text: "I edit cinematic game montages and highlight reels.",
      buttonLabel: "SUBSCRIBE",
      youtubeLink: "https://youtube.com/@kaztrogamingyt?si=xbqWIlQv-mQPZWuF"
    }
  ];
  
  return(
    <>
      <Header/>
      <div className="card-container">
      {cards.map((card,index) => (
        <Card
          key={index}
          profile={card.profile}
          title={card.title}
          text={card.text}
          buttonLabel={card.buttonLabel}
          youtubeLink={card.youtubeLink}
        />
      ))}
      </div>
      <Footer/>
    </>
  );
}

export default App
