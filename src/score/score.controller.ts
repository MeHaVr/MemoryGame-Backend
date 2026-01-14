import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Logger,  
  Post,
} from '@nestjs/common';
import { Prisma, Score } from '@prisma/client';
import { ScoreService } from './score.service';

@Controller()
export class ScoreController {
  private readonly logger = new Logger(ScoreController.name);

  constructor(private readonly scoreService: ScoreService) {}

  @Get('/scores')
  getScores(): Promise<Score[]> {
    this.logger.log(`Fetched scores`);

    return this.scoreService.scores();
  }

  @Post('/score')
  createScore(@Body() score: Prisma.ScoreCreateInput): Promise<Score> {
    try {
      const createdScore = this.scoreService.createScore(score);
      this.logger.log(`Add score`);

      return createdScore;
    } catch (error) {
      this.logger.error(`Failed to add score`);
      this.logger.error(error);
      throw new BadRequestException('Error updating dimension.');
    }
  }
}
