import React, { useState } from 'react'
import Header from './components/Header.jsx';
import Display from './components/Display.jsx';
import Timer from './components/Timer.jsx'
import './App.css'

const App = () => {

     let [game,setGame] = useState(true);
  return (
    <>
        <div className="app-screen">
            <Header />
            <Timer />
            <Display game={game} setGame={setGame} />
        </div>
    </>
  )
}

export default App