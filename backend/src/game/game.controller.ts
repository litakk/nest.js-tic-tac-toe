import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { GameService } from './game.service';

@Controller('game')
export class GameController {
  constructor(private readonly gameService: GameService) {}

  // GET /game/all - получить все настройки игры
  @Get('all')
  findAll() {
    return this.gameService.findAll();
  }

  // POST /game/:id - сделать ход (игрок делает ход, бот отвечает)
  @Post(':id')
  makeMove(@Param('id') id: string, @Body() body: { board: number[][] }) {
    // Принимаем доску от клиента и возвращаем доску с ходом бота
    const updatedBoard = this.gameService.makeBotMove(body.board);
    return { board: updatedBoard };
  }
}
