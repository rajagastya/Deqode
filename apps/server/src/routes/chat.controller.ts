import { Body, Controller, Param, Post, Res } from '@nestjs/common';
import type { Response } from 'express';
// axios not needed for streaming proxy in this mock

@Controller('chat')
export class ChatController {
  @Post(':threadId/stream')
  async stream(
    @Param('threadId') threadId: string,
    @Body() body: { query: string; userId?: string },
    @Res() res: Response,
  ) {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    // Mock SSE stream: thinking trace and final answer
    const send = (event: string, data: any) => {
      res.write(`event: ${event}\n`);
      res.write(`data: ${JSON.stringify(data)}\n\n`);
    };

    send('thinking', { step: 1, text: 'Searching web for relevant sources' });
    setTimeout(() => send('thinking', { step: 2, text: 'Analyzing financial reports and news' }), 300);
    setTimeout(() => send('sources', { items: [
      { url: 'https://example.com/hdfc-q1', title: 'HDFC Bank Q1 FY25', snippet: 'Earnings summary and NIM trends' },
      { url: 'https://example.com/peer-comp', title: 'Private bank peer comparison', snippet: 'Valuation multiples vs peers' }
    ] }), 700);
    setTimeout(() => send('token', { text: 'HDFC Bank appears ' }), 900);
    setTimeout(() => send('token', { text: 'modestly undervalued ' }), 1000);
    setTimeout(() => send('token', { text: 'relative to peers ' }), 1100);
    setTimeout(() => send('final', { markdown: 'Preliminary view: HDFC Bank is modestly undervalued vs peers over the last two quarters. [1][2]' }), 1500);
    setTimeout(() => res.end(), 1700);
  }
}


