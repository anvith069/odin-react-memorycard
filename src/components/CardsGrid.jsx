import '../App.css'
import { useEffect, useState } from 'react'
import Card from './Card'

export default function CardsGrid({
    cards,
    clickedCards,
    setClickedCards
}){
    const [cardsArray,setCardsArray] = useState(cards);
    useEffect(
        ()=>{
            setCardsArray(cards);
        },[cards.length]
    )
    function reShuffleCards(){
        const newArr = randomArray(cardsArray);
        setCardsArray(newArr);
    }
    return (
        <div className='GridContainer'>
            {cardsArray.map((card)=>{
                return (
                    <Card {
                        ...{clickedCards,setClickedCards}
                    }
                    reShuffleCards={reShuffleCards}
                    card={card}
                    key={card.id}
                    />
                )
            })}
        </div>
    );
}

function randomArray(array){
    const newArr = [...array];
    if(array.length <= 1) return newArr;
    for(let i=array.length-1;i>0;i--){
        const j = Math.floor(Math.random() * (i+1));
        [newArr[i],newArr[j]] = [newArr[j],newArr[i]];
    }
    return newArr;
}