import { useState, useEffect } from "react"

export const useGameLogic = (cardValues) => {

    const [cards, setCards] = useState([])
  const [matchedCards, setMatchedCards] = useState([])
  const [flippedCards, setFlippedCards] = useState([])
  const [score, setScore] = useState(0)
  const [moves, setMoves] = useState(0)

  const shuffleArray = (array) => {
    const shuffled = [...array];
    for ( let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }


  const initializeGame = () => {
    const shuffled = shuffleArray(cardValues)

    const cardsArray = shuffled.map((value, index) => ({
      id: index,
      value,
      isFlipped: true,
      isMatched: false,
    }))
    setCards(cardsArray)
    setMatchedCards([])
    setMoves(0);
    setScore(0);
    setFlippedCards([])
    setTimeout(() => {
  setCards(prev => prev.map(card => ({ ...card, isFlipped: false })));
}, 1000);
  }

  useEffect(() => {
    initializeGame()
  }, [])

const handleCardClick = (clickedCard) => {

  if (flippedCards.length >= 2 || clickedCard.isFlipped || clickedCard.isMatched) return;


  const newCards = cards.map((c) =>
    c.id === clickedCard.id ? { ...c, isFlipped: true } : c
  );
  setCards(newCards);

  const newFlippedCards = [...flippedCards, clickedCard];
  setFlippedCards(newFlippedCards);


  if (newFlippedCards.length === 2) {
    const [firstCard, secondCard] = newFlippedCards;

    if (firstCard.value === secondCard.value) {
              setScore((prev) => prev + 1);

      const matchedCards = newCards.map((c) =>
        c.id === firstCard.id || c.id === secondCard.id
          ? { ...c, isMatched: true }
          : c
      );
      setCards(matchedCards);
      setMatchedCards((prev) => [...prev, firstCard.value, secondCard.value]);
      setFlippedCards([]);
    } else {

      setTimeout(() => {
        setCards((prevCards) =>
          prevCards.map((c) =>
            c.id === firstCard.id || c.id === secondCard.id
              ? { ...c, isFlipped: false }
              : c
          )
        );
        setFlippedCards([]);
      }, 1000);
    }

    setMoves((prev) => prev + 1);
  }
};

const isGameComplete = matchedCards.length === cardValues.length;


return {cards, score, moves, isGameComplete, initializeGame, handleCardClick}
}