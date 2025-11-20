import { api } from './http';
import type { MenuItem, Project, ReportPage } from '../types';

export const fetchProjects = async () => {
  const { data } = await api.get<Project[]>('/api/projects');
  return data;
};

export const createProject = async (payload: { name: string; description?: string }) => {
  const { data } = await api.post<Project>('/api/projects', payload);
  return data;
};

export const fetchMenus = async (projectId: number) => {
  const { data } = await api.get<MenuItem[]>(`/api/projects/${projectId}/menus`);
  return data;
};

export const createMenu = async (
  projectId: number,
  payload: { title: string; path: string; order?: number; reportPageId?: number }
) => {
  const { data } = await api.post<MenuItem>(`/api/projects/${projectId}/menus`, payload);
  return data;
};

export const fetchReports = async (projectId: number) => {
  const { data } = await api.get<ReportPage[]>(`/api/projects/${projectId}/reports`);
  return data;
};

export const createReport = async (projectId: number, payload: Partial<ReportPage>) => {
  const { data } = await api.post<ReportPage>(`/api/projects/${projectId}/reports`, payload);
  return data;
};

export const fetchReportDetail = async (id: number) => {
  const { data } = await api.get<ReportPage>(`/api/reports/${id}`);
  return data;
};

export const updateReport = async (id: number, payload: Partial<ReportPage>) => {
  const { data } = await api.put<ReportPage>(`/api/reports/${id}`, payload);
  return data;
};
