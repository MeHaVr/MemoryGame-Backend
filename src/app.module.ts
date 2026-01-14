import { Module } from '@nestjs/common';
import { CardModule } from './card/card.module';
import { PrismaService } from './database/prisma/prisma.service';
import { ScoreModule } from './score/score.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';

@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, 'assets'),
      // exclude: ['/api/{*test}'],
      serveStaticOptions: {
        fallthrough: false,
      },
    }),
    CardModule,
    ScoreModule,
  ],
  controllers: [],
  providers: [PrismaService],
})
export class AppModule {
  // left empty intentionally
}
