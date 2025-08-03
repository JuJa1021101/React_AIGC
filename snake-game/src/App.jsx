import React, { useState, useEffect } from 'react';
import Snake from './Snake';
import Food from './Food';
import './App.css';

const getRandomCoordinates = () => {
  let min = 1;
  let max = 98;
  let x = Math.floor((Math.random() * (max - min + 1) + min) / 2) * 2;
  let y = Math.floor((Math.random() * (max - min + 1) + min) / 2) * 2;
  return [x, y];
}

const App = () => {
  const [snakeDots, setSnakeDots] = useState([
    [0, 0],
    [2, 0]
  ]);
  const [food, setFood] = useState(getRandomCoordinates());
  const [direction, setDirection] = useState('RIGHT');
  const [speed, setSpeed] = useState(200);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    if (gameOver) return;

    const moveSnake = setInterval(() => {
      move();
    }, speed);

    document.onkeydown = onKeyDown;

    return () => {
      clearInterval(moveSnake);
    }
  }, [snakeDots, direction, gameOver]);

  const onKeyDown = (e) => {
    e = e || window.event;
    switch (e.keyCode) {
      case 38:
        if (direction !== 'DOWN') setDirection('UP');
        break;
      case 40:
        if (direction !== 'UP') setDirection('DOWN');
        break;
      case 37:
        if (direction !== 'RIGHT') setDirection('LEFT');
        break;
      case 39:
        if (direction !== 'LEFT') setDirection('RIGHT');
        break;
      default:
        break;
    }
  }

  const move = () => {
    let dots = [...snakeDots];
    let head = dots[dots.length - 1];

    switch (direction) {
      case 'RIGHT':
        head = [head[0] + 2, head[1]];
        break;
      case 'LEFT':
        head = [head[0] - 2, head[1]];
        break;
      case 'DOWN':
        head = [head[0], head[1] + 2];
        break;
      case 'UP':
        head = [head[0], head[1] - 2];
        break;
      default:
        break;
    }

    dots.push(head);
    dots.shift();
    setSnakeDots(dots);
    checkIfOutOfBorders(head);
    checkIfCollapsed(dots);
    checkIfEat(head);
  }

  const checkIfOutOfBorders = (head) => {
    if (head[0] >= 100 || head[0] < 0 || head[1] >= 100 || head[1] < 0) {
      onGameOver();
    }
  }

  const checkIfCollapsed = (snake) => {
    let head = snake[snake.length - 1];
    for (let i = 0; i < snake.length - 1; i++) {
      if (head[0] === snake[i][0] && head[1] === snake[i][1]) {
        onGameOver();
      }
    }
  }

  const checkIfEat = (head) => {
    if (head[0] === food[0] && head[1] === food[1]) {
      setFood(getRandomCoordinates());
      enlargeSnake();
      increaseSpeed();
    }
  }

  const enlargeSnake = () => {
    let newSnake = [...snakeDots];
    newSnake.unshift([]);
    setSnakeDots(newSnake);
  }

  const increaseSpeed = () => {
    if (speed > 10) {
      setSpeed(speed - 10);
    }
  }

  const onGameOver = () => {
    alert(`Game Over. Snake length is ${snakeDots.length}`);
    setSnakeDots([
      [0, 0],
      [2, 0]
    ]);
    setFood(getRandomCoordinates());
    setDirection('RIGHT');
    setSpeed(200);
    setGameOver(true);
  }

  return (
    <div className="game-area">
      <Snake snakeDots={snakeDots} />
      <Food dot={food} />
    </div>
  );
}

export default App;
