import { Injectable, Logger } from '@nestjs/common';
import { Card } from '@prisma/client';
import { PrismaService } from '../database/prisma/prisma.service';

@Injectable()
export class CardService {
  private readonly logger = new Logger(CardService.name);

  constructor(private prisma: PrismaService) {}

  async cards(): Promise<Card[]> {
    return this.prisma.card.findMany();
  }
}
