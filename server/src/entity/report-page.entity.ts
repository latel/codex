import { Column, Entity, ManyToOne, OneToMany } from 'typeorm';
import { BaseEntity } from './base.entity';
import { Project } from './project.entity';
import { ReportComponent } from './report-component.entity';

@Entity()
export class ReportPage extends BaseEntity {
  @Column({ length: 120 })
  title!: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @ManyToOne(() => Project, project => project.reportPages, { onDelete: 'CASCADE' })
  project!: Project;

  @OneToMany(() => ReportComponent, component => component.reportPage, {
    cascade: true,
  })
  components!: ReportComponent[];

  @Column({ type: 'json', nullable: true })
  layoutConfig?: Record<string, any>;
}
