import { Controller, Get, Logger } from '@nestjs/common';
import { Card } from '@prisma/client';
import { CardService } from './card.service';

@Controller()
export class CardController {
  private readonly logger = new Logger(CardController.name);

  constructor(private readonly cardService: CardService) {}

  @Get('/cards')
  getCards(): Promise<Card[]> {
    this.logger.log(`Fetched cards`);
    return this.cardService.cards();
  }
}
