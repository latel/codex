import { defineStore } from 'pinia';
import { createProject, fetchMenus, fetchProjects, fetchReportDetail, fetchReports, updateReport } from '../api/projects';
import { mockMenus, mockProjects, mockReports } from '../mock/mockData';
import type { MenuItem, Project, ReportPage } from '../types';

export const useReportStore = defineStore('report-store', {
  state: () => ({
    projects: [] as Project[],
    menus: [] as MenuItem[],
    reports: [] as ReportPage[],
    currentProjectId: null as number | null,
    currentReportId: null as number | null,
    loading: false,
    error: '',
  }),
  getters: {
    currentProject(state) {
      return state.projects.find(p => p.id === state.currentProjectId) || null;
    },
    currentReport(state) {
      return state.reports.find(r => r.id === state.currentReportId) || null;
    },
  },
  actions: {
    async bootstrap() {
      try {
        this.loading = true;
        this.projects = await fetchProjects();
      } catch (err) {
        // fallback to mock data
        this.projects = mockProjects;
        this.error = 'API 不可用，使用示例数据';
      } finally {
        this.loading = false;
      }

      const firstProject = this.projects[0];
      if (!this.currentProjectId && firstProject) {
        await this.selectProject(firstProject.id);
      }
    },

    async selectProject(id: number) {
      this.currentProjectId = id;
      await this.loadMenus(id);
      await this.loadReports(id);
    },

    async loadMenus(projectId: number) {
      try {
        this.menus = await fetchMenus(projectId);
      } catch (err) {
        this.menus = mockMenus[projectId] || [];
      }
    },

    async loadReports(projectId: number) {
      try {
        this.reports = await fetchReports(projectId);
      } catch (err) {
        const menuReports =
          (mockMenus[projectId] || [])
            .map(menu => (menu.reportPageId ? mockReports[menu.reportPageId] : null))
            .filter(Boolean) as ReportPage[];
        this.reports = menuReports;
      }

      const firstReport = this.reports[0];
      if (!this.currentReportId && firstReport) {
        this.currentReportId = firstReport.id;
      }
    },

    async loadReportDetail(reportId: number) {
      try {
        const report = await fetchReportDetail(reportId);
        const index = this.reports.findIndex(r => r.id === reportId);
        if (index >= 0) {
          this.reports.splice(index, 1, report);
        } else {
          this.reports.push(report);
        }
        this.currentReportId = reportId;
        return report;
      } catch (err) {
        const report = mockReports[reportId];
        if (report) {
          const index = this.reports.findIndex(r => r.id === reportId);
          if (index >= 0) {
            this.reports.splice(index, 1, report);
          } else {
            this.reports.push(report);
          }
          this.currentReportId = reportId;
        }
        return report;
      }
    },

    async addProject(payload: { name: string; description?: string }) {
      try {
        const created = await createProject(payload);
        this.projects.push(created);
        await this.selectProject(created.id);
      } catch (err) {
        const fake: Project = {
          id: Math.max(...this.projects.map(p => p.id), 0) + 1,
          ...payload,
        };
        this.projects.push(fake);
        await this.selectProject(fake.id);
      }
    },

    async saveReport(reportId: number, payload: Partial<ReportPage>) {
      try {
        const updated = await updateReport(reportId, payload);
        const idx = this.reports.findIndex(r => r.id === reportId);
        if (idx >= 0) this.reports.splice(idx, 1, updated);
      } catch (err) {
        const idx = this.reports.findIndex(r => r.id === reportId);
        if (idx >= 0) {
          const current = this.reports[idx];
          if (!current) return;
          const merged: ReportPage = {
            ...current,
            ...payload,
            id: reportId,
            title: payload.title ?? current.title,
            components: payload.components ?? current.components,
          };
          this.reports.splice(idx, 1, merged);
        }
      }
    },
  },
});
