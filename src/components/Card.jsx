import { url } from "../data/data";


export default function Card({
    card,
    clickedCards,
    setClickedCards,
    reShuffleCards}){
    function clickHandler(){
        const idx = clickedCards.findIndex(
            (clickedCard)=>{
                return clickedCard.id === card.id;
            }
        )
        if(idx === -1){
            setClickedCards([...clickedCards,card]);
        }
        else{
            setClickedCards([]);
        }
        reShuffleCards();
    }
    return(
        <div className="cardDiv" onClick={clickHandler}>
            <div style={{
                backgroundImage: `url(${card.image})`,
                backgroundSize: "fit",
                backgroundPosition: "top center",
                backgroundRepeat: "no-repeat",
                minHeight: "400px"
            }}></div>
            <div>{card.name}</div>
        </div>
    )
}