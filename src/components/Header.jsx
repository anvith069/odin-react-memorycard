import '../App.css'
import { useEffect, useState } from 'react'


export default function Header({clickedCards}){
    return(
        <header>
            <div>Memory Card</div>
            <ScoreDisplay clickedCards={clickedCards}/>
        </header>
    )
}

function ScoreDisplay({clickedCards}){
    const [bestScore,setBestScore] = useState(0);


    useEffect(()=>{
        const newBestScore = Math.max(
            bestScore,
            clickedCards.length
        );
        setBestScore(newBestScore);
        return ()=>{
            setBestScore(0);
        }
    },[clickedCards.length]);

    return(
        <div className='scoreDisplay'>
            <div>Score: {clickedCards.length}</div>
            <div>Best Score: {bestScore}</div>
        </div>
    )
}