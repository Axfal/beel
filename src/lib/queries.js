import { unstable_cache } from 'next/cache';
import {
  ensureSchema,
  getServices,
  getServiceBySlug,
  getProjects,
  getProjectBySlug,
  getTeamMembers,
  getFaqs,
  getDbTelemetry
} from './db';
import { seedServices, seedProjects, seedTeam, seedFaqs } from './seed-data';

export const fetchServices = unstable_cache(
  async () => {
    try {
      await ensureSchema();
      const rows = await getServices();
      return rows.length ? rows : seedServices;
    } catch {
      return seedServices;
    }
  },
  ['beel-services'],
  { revalidate: 300 }
);

export const fetchService = unstable_cache(
  async (slug) => {
    try {
      await ensureSchema();
      const row = await getServiceBySlug(slug);
      return row || seedServices.find((s) => s.slug === slug) || seedServices[0];
    } catch {
      return seedServices.find((s) => s.slug === slug) || seedServices[0];
    }
  },
  ['beel-service-by-slug'],
  { revalidate: 300 }
);

export const fetchProjects = unstable_cache(
  async (category = 'All') => {
    try {
      await ensureSchema();
      const rows = await getProjects(category);
      return rows.length ? rows : seedProjects;
    } catch {
      return seedProjects;
    }
  },
  ['beel-projects'],
  { revalidate: 300 }
);

export const fetchProject = unstable_cache(
  async (slug) => {
    try {
      await ensureSchema();
      const row = await getProjectBySlug(slug);
      return row || seedProjects.find((p) => p.slug === slug) || seedProjects[0];
    } catch {
      return seedProjects.find((p) => p.slug === slug) || seedProjects[0];
    }
  },
  ['beel-project-by-slug'],
  { revalidate: 300 }
);

export const fetchTeam = unstable_cache(
  async () => {
    try {
      await ensureSchema();
      const rows = await getTeamMembers();
      return rows.length ? rows : seedTeam;
    } catch {
      return seedTeam;
    }
  },
  ['beel-team'],
  { revalidate: 300 }
);

export const fetchFaqs = unstable_cache(
  async () => {
    try {
      await ensureSchema();
      const rows = await getFaqs();
      return rows.length ? rows : seedFaqs;
    } catch {
      return seedFaqs;
    }
  },
  ['beel-faqs'],
  { revalidate: 300 }
);

export async function fetchDbTelemetry() {
  try {
    await ensureSchema();
    return await getDbTelemetry();
  } catch (err) {
    return {
      connected: false,
      provider: 'Neon Serverless PostgreSQL',
      region: 'us-east-2 (AWS)',
      database: 'neondb',
      error: err.message,
      counts: {
        services_count: seedServices.length,
        projects_count: seedProjects.length,
        team_count: seedTeam.length,
        faqs_count: seedFaqs.length,
        inquiries_count: 0
      }
    };
  }
}
