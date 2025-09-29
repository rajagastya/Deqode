import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Controller('threads')
export class ThreadsController {
  constructor(private prisma: PrismaService) {}

  @Post()
  async create(@Body() body: { userId: string; title?: string }) {
    const thread = await this.prisma.thread.create({ data: { userId: body.userId, title: body.title || 'New Thread' } });
    return thread;
  }

  @Get(':id/messages')
  async messages(@Param('id') id: string) {
    const messages = await this.prisma.message.findMany({ where: { threadId: id }, orderBy: { createdAt: 'asc' } });
    return messages;
  }

  @Post(':id/messages')
  async addMessage(@Param('id') id: string, @Body() body: { role: string; content: string }) {
    const msg = await this.prisma.message.create({ data: { threadId: id, role: body.role, content: body.content } });
    return msg;
  }

  @Get()
  async list(@Query('userId') userId: string) {
    return this.prisma.thread.findMany({ where: { userId }, orderBy: { updatedAt: 'desc' } });
  }
}


