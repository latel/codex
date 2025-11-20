export interface Project {
  id: number;
  name: string;
  description?: string;
}

export interface MenuItem {
  id: number;
  title: string;
  path: string;
  order: number;
  reportPageId?: number;
}

export interface ComponentLayout {
  x: number;
  y: number;
  w: number;
  h: number;
  i?: string;
}

export interface ComponentSchema {
  type?: string;
  title?: string;
  description?: string;
  properties?: Record<string, any>;
  required?: string[];
}

export interface ReportComponent {
  id?: number | string;
  type: string;
  title: string;
  schema?: ComponentSchema;
  props?: Record<string, any>;
  layout?: ComponentLayout;
}

export interface ReportPage {
  id: number;
  title: string;
  description?: string;
  projectId?: number;
  layoutConfig?: Record<string, any>;
  components: ReportComponent[];
}
