import { Injectable } from '@nestjs/common';

@Injectable()
export class GameService {
  // Настройки игры (для GET /game/all)
  private gameSettings = [
    {
      board: [
        [0, 0, 0],
        [0, 0, 0],
        [0, 0, 0],
      ],
    },
  ];

  // GET /game/all - вернуть настройки
  findAll() {
    return this.gameSettings;
  }

  // POST /game/:id - бот делает ход
  // Принимает доску, где 0 = пусто, 1 = X (игрок), 2 = O (бот)
  // Возвращает доску с ходом бота
  makeBotMove(board: number[][]): number[][] {
    // Копируем доску, чтобы не изменять оригинал
    const newBoard = board.map((row) => [...row]);

    // Простая логика бота: находим первую пустую клетку и ставим O (2)
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        if (newBoard[row][col] === 0) {
          // Нашли пустую клетку - ставим O (бот = 2)
          newBoard[row][col] = 2;
          return newBoard;
        }
      }
    }

    // Если все клетки заняты, возвращаем доску как есть
    return newBoard;
  }
} 
