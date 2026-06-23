import React, { useState, useEffect } from 'react';
import './display.css';
import pics from './Images.jsx';
import cardBack from '../assets/final/face.jpg';

const Display = () => {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]); // which cards are temporarily flipped
  const [matched, setMatched] = useState([]); // permanently matched indexes
  let [turn,setTurn] = useState("")

  useEffect(() => {
    setCards(shuffleArray(pics)); // shuffle once when game loads
  }, []);

  // shuffle helper
  function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  }

  // handle card click
  const handleFlip = (index) => {
    setTurn(index);   
    // ignore clicks on same or already matched cards
    if (flipped.includes(index) || matched.includes(index)) return;

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      const [first, second] = newFlipped;
      if (cards[first] === cards[second]) {
        // matched pair
        setMatched([...matched, first, second]);
        setFlipped([]);
      } else {
        // not matched → flip back after short delay
        setTimeout(() => setFlipped([]), 1500);
      }
    }
  };

  return (
    <div className="display-screen">
      <div className="game-screen">
        {cards.map((src, index) => {
          const isFlipped = flipped.includes(index) || matched.includes(index);
          return (
            <div
              key={index}
              className= {`${ turn===index ? "turn" : "" } cards`}
              onClick={() => handleFlip(index)}
            >
              <img
                src={isFlipped ? src : cardBack}
                alt={`card-${index}`}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Display;
