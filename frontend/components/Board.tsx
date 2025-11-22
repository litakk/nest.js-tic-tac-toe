'use client';

type BoardProps = {
  board: number[][]; // Доска: 0 = пусто, 1 = X, 2 = O
  onCellClick: (row: number, col: number) => void;
  isLoading: boolean; 
};

export default function Board({ board, onCellClick, isLoading }: BoardProps) {
  const getCellContent = (value: number) => {
    if (value === 1) {
      return <span className="text-4xl font-bold text-blue-600">X</span>;
    }
    if (value === 2) {
      return <span className="text-4xl font-bold text-red-600">O</span>;
    }
    return null;
  };

  return (
    <div className="grid grid-cols-3 gap-2 bg-gray-800 p-2 rounded-lg">
      {board.map((row, rowIndex) =>
        row.map((cell, colIndex) => (
          <button
            key={`${rowIndex}-${colIndex}`}
            onClick={() => onCellClick(rowIndex, colIndex)}
            disabled={cell !== 0 || isLoading}
            className="w-24 h-24 sm:w-28 sm:h-28 bg-white border-2 border-gray-300 rounded-lg flex items-center justify-center transition-all duration-200 hover:bg-gray-50 hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
          >
            {getCellContent(cell)}
          </button>
        ))
      )}
    </div>
  );
}

