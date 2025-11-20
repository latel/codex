import { Column, Entity, OneToMany } from 'typeorm';
import { BaseEntity } from './base.entity';
import { Menu } from './menu.entity';
import { ReportPage } from './report-page.entity';

@Entity()
export class Project extends BaseEntity {
  @Column({ length: 120 })
  name!: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @OneToMany(() => Menu, menu => menu.project)
  menus!: Menu[];

  @OneToMany(() => ReportPage, page => page.project)
  reportPages!: ReportPage[];
}
