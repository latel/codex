import { v4 as uuid } from 'uuid';
import type { ComponentSchema, ReportComponent } from '../types';

export interface ComponentMeta {
  type: string;
  title: string;
  description: string;
  icon: string;
  schema: ComponentSchema;
  defaultProps: Record<string, any>;
  layout: { w: number; h: number };
}

export const COMPONENT_LIBRARY: ComponentMeta[] = [
  {
    type: 'metricCard',
    title: '指标卡',
    description: '展示 KPI 数值与环比趋势',
    icon: 'bi-speedometer2',
    schema: {
      title: '指标卡',
      properties: {
        title: { type: 'string', title: '标题' },
        value: { type: 'string', title: '数值' },
        unit: { type: 'string', title: '单位' },
        trend: { type: 'number', title: '变化(%)' },
        color: { type: 'string', title: '主题色' },
      },
    },
    defaultProps: {
      title: '指标',
      value: '1,024',
      unit: '',
      trend: 3.2,
      color: '#2e5ceb',
    },
    layout: { w: 3, h: 2 },
  },
  {
    type: 'chart-line',
    title: '折线图',
    description: '趋势对比折线',
    icon: 'bi-graph-up',
    schema: {
      title: '折线图',
      properties: {
        title: { type: 'string', title: '标题' },
        labels: { type: 'array', title: 'X 轴', items: { type: 'string' } },
        series: { type: 'array', title: '数值', items: { type: 'number' } },
        color: { type: 'string', title: '颜色' },
      },
    },
    defaultProps: {
      title: '趋势',
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      series: [12, 14, 10, 18, 12, 24, 20],
      color: '#2e5ceb',
    },
    layout: { w: 6, h: 4 },
  },
  {
    type: 'chart-bar',
    title: '柱状图',
    description: '分组对比',
    icon: 'bi-bar-chart',
    schema: {
      title: '柱状图',
      properties: {
        title: { type: 'string', title: '标题' },
        labels: { type: 'array', title: '类目', items: { type: 'string' } },
        series: { type: 'array', title: '数值', items: { type: 'number' } },
        color: { type: 'string', title: '颜色' },
      },
    },
    defaultProps: {
      title: '分渠道',
      labels: ['A', 'B', 'C', 'D'],
      series: [320, 540, 230, 390],
      color: '#24b47e',
    },
    layout: { w: 6, h: 4 },
  },
  {
    type: 'chart-pie',
    title: '饼图',
    description: '占比结构',
    icon: 'bi-pie-chart',
    schema: {
      title: '饼图',
      properties: {
        title: { type: 'string', title: '标题' },
        data: {
          type: 'array',
          title: '数据',
          items: { type: 'object', properties: { name: { type: 'string' }, value: { type: 'number' } } },
        },
      },
    },
    defaultProps: {
      title: '来源占比',
      data: [
        { name: '搜索', value: 320 },
        { name: '社交', value: 280 },
        { name: '广告', value: 180 },
        { name: '推荐', value: 220 },
      ],
    },
    layout: { w: 4, h: 4 },
  },
  {
    type: 'table',
    title: '表格',
    description: '轻量表格',
    icon: 'bi-layout-wtf',
    schema: {
      title: '表格',
      properties: {
        title: { type: 'string', title: '标题' },
      },
    },
    defaultProps: {
      title: '榜单',
      columns: ['名称', '数值', '趋势'],
      rows: [
        ['A', '30%', '+2%'],
        ['B', '22%', '-1%'],
        ['C', '18%', '+5%'],
      ],
    },
    layout: { w: 6, h: 5 },
  },
  {
    type: 'text',
    title: '说明文字',
    description: 'Markdown 式说明',
    icon: 'bi-card-text',
    schema: {
      title: '文本',
      properties: {
        content: { type: 'string', title: '内容' },
        align: { type: 'string', title: '对齐', enum: ['left', 'center', 'right'] },
      },
    },
    defaultProps: {
      content: '这里可以写业务说明或 KPI 解释。',
      align: 'left',
    },
    layout: { w: 6, h: 2 },
  },
];

export const createComponentFromMeta = (meta: ComponentMeta): ReportComponent => ({
  id: uuid(),
  type: meta.type,
  title: meta.title,
  schema: meta.schema,
  props: { ...meta.defaultProps },
  layout: { ...meta.layout, x: 0, y: 0 },
});
