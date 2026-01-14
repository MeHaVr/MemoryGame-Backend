import { Injectable } from '@nestjs/common';
import { Prisma, Score } from '@prisma/client';
import { PrismaService } from '../database/prisma/prisma.service';

@Injectable()
export class ScoreService {
  constructor(private prisma: PrismaService) {}

  async scores(): Promise<Score[]> {
    return this.prisma.score.findMany();
  }

  async createScore(data: Prisma.ScoreCreateInput): Promise<Score> {
    const score = await this.prisma.score.create({
      data,
    });

    return score;
  }
}
