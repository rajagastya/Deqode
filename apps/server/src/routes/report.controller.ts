import { Controller, Get, Param, Res } from '@nestjs/common';
import type { Response } from 'express';

@Controller('report')
export class ReportController {
  @Get(':threadId/download')
  async download(@Param('threadId') threadId: string, @Res() res: Response) {
    const markdown = `# Research Report\\n\\nThread: ${threadId}\\n\\n- Finding: Example finding\\n\\nSources:\\n1. https://example.com/hdfc-q1\\n2. https://example.com/peer-comp`;
    res.setHeader('Content-Type', 'text/markdown');
    res.setHeader('Content-Disposition', `attachment; filename=report-${threadId}.md`);
    res.send(markdown);
  }
}


