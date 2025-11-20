import { Body, Controller, Get, Inject, Param, Post } from '@midwayjs/decorator';
import { Context } from '@midwayjs/koa';
import { ProjectService, CreateProjectDTO, CreateMenuDTO } from '../service/project.service';
import { ReportService, ReportPayload } from '../service/report.service';

@Controller('/api/projects')
export class ProjectController {
  @Inject()
  ctx!: Context;

  @Inject()
  projectService!: ProjectService;

  @Inject()
  reportService!: ReportService;

  @Get('/')
  async listProjects() {
    const projects = await this.projectService.listProjects();
    this.ctx.body = projects;
  }

  @Post('/')
  async createProject(@Body() payload: CreateProjectDTO) {
    const project = await this.projectService.createProject(payload);
    this.ctx.body = project;
  }

  @Get('/:projectId/menus')
  async listMenus(@Param('projectId') projectId: string) {
    const menus = await this.projectService.listMenus(Number(projectId));
    this.ctx.body = menus;
  }

  @Post('/:projectId/menus')
  async createMenu(@Param('projectId') projectId: string, @Body() payload: CreateMenuDTO) {
    const menu = await this.projectService.createMenu(Number(projectId), payload);
    this.ctx.body = menu;
  }

  @Get('/:projectId/reports')
  async listReports(@Param('projectId') projectId: string) {
    const reports = await this.reportService.listByProject(Number(projectId));
    this.ctx.body = reports;
  }

  @Post('/:projectId/reports')
  async createReport(@Param('projectId') projectId: string, @Body() payload: ReportPayload) {
    const report = await this.reportService.createReport(Number(projectId), payload);
    this.ctx.body = report;
  }
}
