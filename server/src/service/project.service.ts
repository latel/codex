import { Inject, Provide } from '@midwayjs/decorator';
import { InjectEntityModel } from '@midwayjs/typeorm';
import { Repository } from 'typeorm';
import { Menu } from '../entity/menu.entity';
import { Project } from '../entity/project.entity';
import { ReportPage } from '../entity/report-page.entity';

export interface CreateProjectDTO {
  name: string;
  description?: string;
}

export interface CreateMenuDTO {
  title: string;
  path: string;
  order?: number;
  reportPageId?: number;
}

@Provide()
export class ProjectService {
  @InjectEntityModel(Project)
  projectRepo!: Repository<Project>;

  @InjectEntityModel(Menu)
  menuRepo!: Repository<Menu>;

  @InjectEntityModel(ReportPage)
  reportRepo!: Repository<ReportPage>;

  async listProjects() {
    return this.projectRepo.find({ order: { id: 'ASC' } });
  }

  async getProject(id: number) {
    return this.projectRepo.findOne({ where: { id } });
  }

  async createProject(payload: CreateProjectDTO) {
    const project = this.projectRepo.create(payload);
    return this.projectRepo.save(project);
  }

  async listMenus(projectId: number) {
    return this.menuRepo.find({
      where: { project: { id: projectId } },
      relations: ['reportPage'],
      order: { order: 'ASC' },
    });
  }

  async createMenu(projectId: number, payload: CreateMenuDTO) {
    const project = await this.getProject(projectId);
    if (!project) {
      throw new Error('Project not found');
    }
    const menu = this.menuRepo.create({
      ...payload,
      project,
    });

    if (payload.reportPageId) {
      const page = await this.reportRepo.findOne({ where: { id: payload.reportPageId } });
      if (page) {
        menu.reportPage = page;
      }
    }

    return this.menuRepo.save(menu);
  }
}
