'use client';

import { useState } from 'react';
import Board from '@/components/Board';

// 0 = пустая клетка, 1 = X (игрок), 2 = O (бот)
type BoardState = number[][];

const INITIAL_BOARD: BoardState = [
  [0, 0, 0],
  [0, 0, 0],
  [0, 0, 0],
];

// URL бэкенда
const API_URL = 'http://localhost:3000';

export default function GamePage() {
  const [board, setBoard] = useState<BoardState>(INITIAL_BOARD);
  const [isLoading, setIsLoading] = useState(false);
  const gameId = '123';

  const handleCellClick = async (row: number, col: number) => {
    if (board[row][col] !== 0 || isLoading) {
      return;
    }

    // Создаем копию доски с ходом игрока (X = 1)
    const newBoard: BoardState = board.map((r, rIdx) =>
      r.map((cell, cIdx) => {
        if (rIdx === row && cIdx === col) {
          return 1; // Ставим X (игрок)
        }
        return cell; // Остальные клетки без изменений
      })
    );

    setBoard(newBoard);
    setIsLoading(true);

    try {
      const response = await fetch(`${API_URL}/game/${gameId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ board: newBoard }),
      });

      if (!response.ok) {
        throw new Error(`Ошибка HTTP! Статус: ${response.status}`);
      }

      const data = await response.json();

      // Обновляем доску с ответом от сервера (бот сделал ход O = 2)
      if (data.board && Array.isArray(data.board)) {
        setBoard(data.board);
      }
    } catch (error) {
      console.error('Ошибка при отправке хода:', error);
      alert('Ошибка соединения с сервером. Убедитесь, что backend запущен на http://localhost:3000');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setBoard(INITIAL_BOARD);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
        <h1 className="text-4xl font-bold text-center mb-2 text-gray-800">
          Tic-Tac-Toe
        </h1>
        <p className="text-center text-gray-600 mb-6">
          Вы играете за X, бот играет за O
        </p>

        <Board board={board} onCellClick={handleCellClick} isLoading={isLoading} />

        <div className="mt-6 flex justify-center">
          <button
            onClick={handleReset}
            className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg shadow-md transition-all duration-200 transform hover:scale-105 active:scale-95"
          >
            Сбросить игру
          </button>
        </div>

        {isLoading && (
          <div className="mt-4 text-center text-gray-600">Бот думает...</div>
        )}
      </div>
    </div>
  );
}

