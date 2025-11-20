import { Column, Entity, ManyToOne, OneToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from './base.entity';
import { Project } from './project.entity';
import { ReportPage } from './report-page.entity';

@Entity()
export class Menu extends BaseEntity {
  @Column({ length: 120 })
  title!: string;

  @Column({ length: 120 })
  path!: string;

  @Column({ type: 'int', default: 0 })
  order!: number;

  @ManyToOne(() => Project, project => project.menus, { onDelete: 'CASCADE' })
  project!: Project;

  @OneToOne(() => ReportPage, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn()
  reportPage?: ReportPage;
}
