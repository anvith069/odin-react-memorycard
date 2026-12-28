import { useEffect, useState } from 'react'
import './App.css'
import Header from './components/Header';
import { url } from './data/data';
import CardsGrid from './components/CardsGrid';

function App() {
  const [cards,setCards] = useState([]);
  const [clickedCards,setClickedCards] = useState([]);
  
  useEffect(
    ()=>{
      async function fetchCards(){
        const response = await fetch(`${url}`);
        if(!response.ok) throw new Error("Cannot Fetch Cards");
        const data = await response.json();
        const strawHats = data.map(
          (char)=> {
            return {
            name: char.name.en,
            image: char.image_url,
            id: char.id
          }}
        ).filter(
          (char)=>char.name !== "Zeus"
        );
        setCards(strawHats);
      }
      fetchCards().catch(console.error);
    },[]
  );
  if(cards.length === 0){
    return (
      <>
      <Header clickedCards={clickedCards}/>
      </>
    )
  }
  return(
    <>
      <Header clickedCards={clickedCards}/>
      <CardsGrid 
      cards={cards}
      clickedCards={clickedCards}
      setClickedCards={setClickedCards}
      />
    </>
  );
}

export default App
