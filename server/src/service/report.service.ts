import { Provide } from '@midwayjs/decorator';
import { InjectEntityModel } from '@midwayjs/typeorm';
import { Repository } from 'typeorm';
import { ReportComponent } from '../entity/report-component.entity';
import { ReportPage } from '../entity/report-page.entity';
import { Project } from '../entity/project.entity';

export interface ComponentDTO {
  id?: number;
  type: string;
  title: string;
  props?: Record<string, any>;
  schema?: Record<string, any>;
  layout?: { x: number; y: number; w: number; h: number; i?: string };
}

export interface ReportPayload {
  title: string;
  description?: string;
  layoutConfig?: Record<string, any>;
  components?: ComponentDTO[];
}

@Provide()
export class ReportService {
  @InjectEntityModel(ReportPage)
  reportRepo!: Repository<ReportPage>;

  @InjectEntityModel(ReportComponent)
  componentRepo!: Repository<ReportComponent>;

  @InjectEntityModel(Project)
  projectRepo!: Repository<Project>;

  async listByProject(projectId: number) {
    return this.reportRepo.find({
      where: { project: { id: projectId } },
      order: { id: 'ASC' },
    });
  }

  async getReport(reportId: number) {
    return this.reportRepo.findOne({
      where: { id: reportId },
      relations: ['components'],
    });
  }

  async createReport(projectId: number, payload: ReportPayload) {
    const project = await this.projectRepo.findOne({ where: { id: projectId } });
    if (!project) {
      throw new Error('Project not found');
    }

    const report = this.reportRepo.create({
      title: payload.title,
      description: payload.description,
      layoutConfig: payload.layoutConfig ?? { rowHeight: 20 },
      project,
      components: (payload.components || []).map(component =>
        this.componentRepo.create(component)
      ),
    });

    return this.reportRepo.save(report);
  }

  async updateReport(reportId: number, payload: ReportPayload) {
    const existing = await this.reportRepo.findOne({
      where: { id: reportId },
      relations: ['components'],
    });
    if (!existing) {
      throw new Error('Report not found');
    }

    existing.title = payload.title ?? existing.title;
    existing.description = payload.description ?? existing.description;
    existing.layoutConfig = payload.layoutConfig ?? existing.layoutConfig;

    if (payload.components) {
      // Replace component list for simplicity
      await this.componentRepo.delete({ reportPage: { id: reportId } });
      existing.components = payload.components.map(component => {
        const entity = this.componentRepo.create(component);
        entity.reportPage = existing;
        return entity;
      });
    }

    return this.reportRepo.save(existing);
  }
}
