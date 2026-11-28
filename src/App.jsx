import { useState } from 'react'
import cardBack from './assets/裏側.png'

import './App.css'

function App() {
  const [deckCount, setDeckCount] = useState(40)
  return (
    <main className="duel-screen">
      <div className="duel-field">
        <div className="opponent-side">
          <div className="player-info">PLAYER B　LP 8000</div>
          <div className="monster-zones">
            {Array.from({ length: 5 }, (_, i) => (
              <div className="zone monster-zone" key={i} />
            ))}
          </div>
          <div className="spell-zones">
            {Array.from({ length: 5 }, (_, i) => (
              <div className="zone spell-zone" key={i} />
            ))}
          </div>
        </div>

        <div className="field-center">DUEL FIELD</div>

        <div className="player-side">
          <div className="spell-zones">
            {Array.from({ length: 5 }, (_, i) => (
              <div className="zone spell-zone" key={i} />
            ))}
          </div>
          <div className="monster-zones">
            {Array.from({ length: 5 }, (_, i) => (
              <div className="zone monster-zone" key={i} />
            ))}
          </div>
          
          <div className="deck-stack">
  {Array.from({ length: deckCount }, (_, i) => (
    <img
      src={cardBack}
      alt="デッキ"
      className="deck-card"
      style={{
  bottom: `${i * (deckCount > 10 ? 18 / (deckCount - 1) : 2)}px`
}}
      key={i}
    />
  ))}
  <div className="deck-count">{deckCount}CARDS</div>
</div>
          <div className="player-info">PLAYER A　LP 8000</div>
        </div>
      </div>
    </main>
  )
}

export default App
