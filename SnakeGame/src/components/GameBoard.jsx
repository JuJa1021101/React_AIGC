import React, { useState, useEffect, useRef } from 'react';
import Snake from './Snake';
import Food from './Food';
import Score from './Score';

const GameBoard = () => {
  const [snakeBody, setSnakeBody] = useState([]);
  const [food, setFood] = useState({});
  const [direction, setDirection] = useState('right');
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const gameBoardRef = useRef(null);

  useEffect(() => {
    gameBoardRef.current.focus();
    initializeGame();
  }, []);

  useEffect(() => {
    if (snakeBody.length) {
      const timer = setInterval(moveSnake, 300);
      return () => clearInterval(timer);
    }
  }, [snakeBody, direction]);

  const initializeGame = () => {
    const initialSnake = [{ x: 200, y: 200 }];
    setSnakeBody(initialSnake);
    setFood(getRandomPosition());
    setDirection('right');
    setIsGameOver(false);
    setScore(0);
  };

  const getRandomPosition = () => {
    const x = Math.floor(Math.random() * 20) * 20;
    const y = Math.floor(Math.random() * 20) * 20;
    return { x, y };
  };

  const moveSnake = () => {
    let newHead;

    switch (direction) {
      case 'right':
        newHead = { x: snakeBody[0].x + 20, y: snakeBody[0].y };
        break;
      case 'left':
        newHead = { x: snakeBody[0].x - 20, y: snakeBody[0].y };
        break;
      case 'up':
        newHead = { x: snakeBody[0].x, y: snakeBody[0].y - 20 };
        break;
      case 'down':
        newHead = { x: snakeBody[0].x, y: snakeBody[0].y + 20 };
        break;
      default:
        return;
    }

    if (isCollisionWithWall(newHead) || isCollisionWithSelf(newHead)) {
      setIsGameOver(true);
      return;
    }

    const newSnakeBody = [newHead, ...snakeBody.slice(0, -1)];

    if (isCollisionWithFood(newHead)) {
      setFood(getRandomPosition());
      setScore(score + 1);
      newSnakeBody.push({});
    }

    setSnakeBody(newSnakeBody);
  };

  const isCollisionWithWall = (head) => {
    return head.x < 0 || head.x >= 400 || head.y < 0 || head.y >= 400;
  };

  const isCollisionWithSelf = (head) => {
    return snakeBody.some((segment) => segment.x === head.x && segment.y === head.y);
  };

  const isCollisionWithFood = (head) => {
    return head.x === food.x && head.y === food.y;
  };

  const handleKeyDown = (event) => {
    if (event.keyCode === 37 && direction !== 'right') {
      setDirection('left');
    } else if (event.keyCode === 38 && direction !== 'down') {
      setDirection('up');
    } else if (event.keyCode === 39 && direction !== 'left') {
      setDirection('right');
    } else if (event.keyCode === 40 && direction !== 'up') {
      setDirection('down');
    }
  };

  return (
    <div>
      <div
        ref={gameBoardRef}
        tabIndex="0"
        onKeyDown={handleKeyDown}
        className="game-board"
      >
        {!isGameOver && <Snake snakeBody={snakeBody} />}
        {!isGameOver && <Food position={food} />}
      </div>
      <Score score={score} />
      {isGameOver && <div>Game Over!</div>}
    </div>
  );
};

export default GameBoard;
