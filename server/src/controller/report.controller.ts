import { Body, Controller, Get, Inject, Param, Put } from '@midwayjs/decorator';
import { Context } from '@midwayjs/koa';
import { ReportService, ReportPayload } from '../service/report.service';

@Controller('/api/reports')
export class ReportController {
  @Inject()
  ctx!: Context;

  @Inject()
  reportService!: ReportService;

  @Get('/:id')
  async getReport(@Param('id') id: string) {
    const report = await this.reportService.getReport(Number(id));
    this.ctx.body = report;
  }

  @Put('/:id')
  async updateReport(@Param('id') id: string, @Body() payload: ReportPayload) {
    const report = await this.reportService.updateReport(Number(id), payload);
    this.ctx.body = report;
  }
}
