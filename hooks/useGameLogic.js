import { useState, useEffect, useRef, useCallback } from "react"

const PEEK_MS = 3000
const MISMATCH_MS = 900
const BEST_KEY = "memory-tiles-best"

const shuffleArray = (array) => {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

const readBest = () => {
  try {
    const value = Number(localStorage.getItem(BEST_KEY))
    return value > 0 ? value : null
  } catch {
    return null
  }
}

const buildDeck = (cardValues) =>
  shuffleArray(cardValues).map((value, index) => ({
    id: index,
    value,
    isFlipped: true,
    isMatched: false,
  }))

export const useGameLogic = (cardValues) => {
  const [cards, setCards] = useState(() => buildDeck(cardValues))
  const [flippedCards, setFlippedCards] = useState([])
  const [score, setScore] = useState(0)
  const [moves, setMoves] = useState(0)
  const [isPeeking, setIsPeeking] = useState(true)
  const [best, setBest] = useState(readBest)
  const timers = useRef([])

  const clearTimers = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }

  const later = useCallback((fn, ms) => {
    timers.current.push(setTimeout(fn, ms))
  }, [])

  const endPeek = useCallback(() => {
    later(() => {
      setCards((prev) => prev.map((card) => ({ ...card, isFlipped: false })))
      setIsPeeking(false)
    }, PEEK_MS)
  }, [later])

  const initializeGame = () => {
    clearTimers()
    setCards(buildDeck(cardValues))
    setMoves(0)
    setScore(0)
    setFlippedCards([])
    setIsPeeking(true)
    endPeek()
  }

  useEffect(() => {
    endPeek()
    return clearTimers
  }, [endPeek])

  const isGameComplete = cards.length > 0 && cards.every((c) => c.isMatched)

  const saveBest = (finalMoves) => {
    if (best !== null && finalMoves >= best) return
    setBest(finalMoves)
    try {
      localStorage.setItem(BEST_KEY, String(finalMoves))
    } catch {
      // storage unavailable: best score just won't persist
    }
  }

  const handleCardClick = (clickedCard) => {
    if (
      isPeeking ||
      flippedCards.length >= 2 ||
      clickedCard.isFlipped ||
      clickedCard.isMatched
    )
      return

    const newCards = cards.map((c) =>
      c.id === clickedCard.id ? { ...c, isFlipped: true } : c
    )
    setCards(newCards)

    const newFlipped = [...flippedCards, clickedCard]
    setFlippedCards(newFlipped)

    if (newFlipped.length < 2) return

    const [first, second] = newFlipped
    setMoves(moves + 1)

    if (first.value === second.value) {
      setScore((prev) => prev + 1)
      const matched = newCards.map((c) =>
        c.id === first.id || c.id === second.id ? { ...c, isMatched: true } : c
      )
      setCards(matched)
      setFlippedCards([])
      if (matched.every((c) => c.isMatched)) saveBest(moves + 1)
    } else {
      later(() => {
        setCards((prev) =>
          prev.map((c) =>
            c.id === first.id || c.id === second.id
              ? { ...c, isFlipped: false }
              : c
          )
        )
        setFlippedCards([])
      }, MISMATCH_MS)
    }
  }

  return {
    cards,
    score,
    moves,
    best,
    isPeeking,
    isGameComplete,
    initializeGame,
    handleCardClick,
    totalPairs: cardValues.length / 2,
  }
}
