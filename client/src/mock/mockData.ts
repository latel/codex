import { v4 as uuid } from 'uuid';
import type { MenuItem, Project, ReportComponent, ReportPage } from '../types';

export const mockProjects: Project[] = [
  {
    id: 1,
    name: '营收看板',
    description: '示例项目：包含销售漏斗与运营指标',
  },
  {
    id: 2,
    name: '体验质量',
    description: 'APM、PV与稳定性追踪',
  },
];

export const mockMenus: Record<number, MenuItem[]> = {
  1: [
    { id: 1, title: '主页', path: '/', order: 1, reportPageId: 1 },
    { id: 2, title: '渠道追踪', path: '/channel', order: 2, reportPageId: 2 },
  ],
  2: [
    { id: 3, title: '体验概览', path: '/', order: 1, reportPageId: 3 },
  ],
};

const baseComponents = (): ReportComponent[] => [
  {
    id: uuid(),
    type: 'metricCard',
    title: '总收入',
    schema: {
      title: '指标卡',
      properties: {
        title: { type: 'string', title: '标题' },
        value: { type: 'string', title: '数值' },
        unit: { type: 'string', title: '单位' },
        trend: { type: 'number', title: '环比(%)' },
        color: { type: 'string', title: '主题色' },
      },
    },
    props: {
      title: '总收入',
      value: '¥12.8M',
      unit: '',
      trend: 8.3,
      color: '#2e5ceb',
    },
    layout: { x: 0, y: 0, w: 3, h: 2 },
  },
  {
    id: uuid(),
    type: 'chart-line',
    title: '7日收入走势',
    schema: {
      title: '折线图',
      properties: {
        title: { type: 'string', title: '标题' },
        color: { type: 'string', title: '主色' },
      },
    },
    props: {
      title: '7日收入走势',
      series: [120, 132, 101, 134, 90, 230, 210],
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      color: '#2e5ceb',
    },
    layout: { x: 3, y: 0, w: 6, h: 4 },
  },
  {
    id: uuid(),
    type: 'table',
    title: 'Top 渠道',
    schema: {
      title: '表格',
      properties: {
        title: { type: 'string', title: '标题' },
      },
    },
    props: {
      title: 'Top 渠道',
      columns: ['渠道', '本周收入', '环比'],
      rows: [
        ['自有广告', '¥4,200,000', '+12%'],
        ['搜索投放', '¥3,130,000', '+5%'],
        ['社交裂变', '¥2,400,000', '+9%'],
      ],
    },
    layout: { x: 0, y: 2, w: 5, h: 4 },
  },
];

export const mockReports: Record<number, ReportPage> = {
  1: {
    id: 1,
    title: '主页',
    description: '示例布局',
    layoutConfig: { colNum: 12, rowHeight: 42 },
    components: baseComponents(),
  },
  2: {
    id: 2,
    title: '渠道追踪',
    description: '渠道转化率',
    layoutConfig: { colNum: 12, rowHeight: 42 },
    components: baseComponents().map((c, idx) => ({
      ...c,
      layout: { ...(c.layout || { x: 0, y: 0, w: 3, h: 3 }), y: idx * 2 },
    })),
  },
  3: {
    id: 3,
    title: '体验概览',
    description: '性能、错误率',
    layoutConfig: { colNum: 12, rowHeight: 42 },
    components: baseComponents(),
  },
};
