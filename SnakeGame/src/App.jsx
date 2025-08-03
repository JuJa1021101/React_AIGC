import React from 'react';
import GameBoard from './components/GameBoard';
import './App.css';

function App() {
  return (
    <div className="app">
      <h1>贪吃蛇游戏</h1>
      <GameBoard />
    </div>
  );
  
}

export default App;
