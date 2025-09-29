import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { computeEmbedding, cosineSimilarity } from '../util/embeddings';

@Controller('memory')
export class MemoryController {
  constructor(private prisma: PrismaService) {}

  @Post()
  async add(@Body() body: { userId: string; content: string; kind?: string }) {
    const emb = computeEmbedding(body.content, 32);
    const mem = await this.prisma.memory.create({ data: {
      userId: body.userId,
      content: body.content,
      kind: body.kind || 'semantic',
      embedding: Buffer.from(JSON.stringify(emb), 'utf8')
    }});
    return { id: mem.id };
  }

  @Get('search')
  async search(@Query('userId') userId: string, @Query('q') q: string) {
    const embQ = computeEmbedding(q, 32);
    const items = await this.prisma.memory.findMany({ where: { userId } });
    const scored = items.map((m) => {
      let emb: number[] = [];
      try { emb = JSON.parse(Buffer.from(m.embedding || []).toString('utf8')) } catch {}
      return { id: m.id, content: m.content, score: cosineSimilarity(embQ, emb) };
    }).sort((a, b) => b.score - a.score).slice(0, 5);
    return { items: scored };
  }
}


