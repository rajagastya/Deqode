import { Module } from '@nestjs/common';
import { AppController } from '../routes/app.controller';
import { AuthModule } from './auth.module';
import { ThreadsModule } from './threads.module';
import { ChatController } from '../routes/chat.controller';
import { ReportController } from '../routes/report.controller';
import { MemoryController } from '../routes/memory.controller';

@Module({
  imports: [AuthModule, ThreadsModule],
  controllers: [AppController, ChatController, ReportController, MemoryController],
  providers: [],
})
export class AppModule {}


