import { Column, Entity, ManyToOne } from 'typeorm';
import { BaseEntity } from './base.entity';
import { ReportPage } from './report-page.entity';

@Entity()
export class ReportComponent extends BaseEntity {
  @Column({ length: 80 })
  type!: string;

  @Column({ length: 120 })
  title!: string;

  @Column({ type: 'json', nullable: true })
  schema?: Record<string, any>;

  @Column({ type: 'json', nullable: true })
  props?: Record<string, any>;

  @Column({ type: 'json', nullable: true })
  layout?: {
    x: number;
    y: number;
    w: number;
    h: number;
    i?: string;
  };

  @ManyToOne(() => ReportPage, page => page.components, { onDelete: 'CASCADE' })
  reportPage!: ReportPage;
}
