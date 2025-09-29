import { Module } from '@nestjs/common';
import { ThreadsController } from '../routes/threads.controller';
import { PrismaService } from '../prisma.service';

@Module({
  controllers: [ThreadsController],
  providers: [PrismaService],
})
export class ThreadsModule {}


