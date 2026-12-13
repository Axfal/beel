import pg from 'pg';

const { Pool } = pg;

function createPool() {
  let connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL environment variable is missing.');
  }
  if (connectionString.includes('sslmode=require') && !connectionString.includes('uselibpqcompat=')) {
    connectionString = connectionString.replace('sslmode=require', 'sslmode=verify-full');
  }
  return new Pool({
    connectionString,
    ssl: { rejectUnauthorized: false },
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 15000
  });
}

export function getPool() {
  if (!globalThis.__beelPgPool) {
    globalThis.__beelPgPool = createPool();
  }
  return globalThis.__beelPgPool;
}

export async function ensureSchema() {
  if (globalThis.__beelSchemaReady) return;
  if (!globalThis.__beelSchemaPromise) {
    const pool = getPool();
    globalThis.__beelSchemaPromise = pool.query(`
    CREATE TABLE IF NOT EXISTS services (
      slug TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      short_name TEXT NOT NULL,
      tagline TEXT NOT NULL,
      description TEXT NOT NULL,
      capabilities JSONB NOT NULL DEFAULT '[]'::jsonb,
      tech JSONB NOT NULL DEFAULT '[]'::jsonb,
      stat TEXT NOT NULL,
      stat_label TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS projects (
      slug TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      subtitle TEXT NOT NULL,
      category TEXT NOT NULL,
      industry TEXT NOT NULL,
      platform TEXT NOT NULL,
      scope TEXT NOT NULL,
      image TEXT NOT NULL DEFAULT '/portfolio/nexus-ai-hub.png',
      tags JSONB NOT NULL DEFAULT '[]'::jsonb,
      overview TEXT NOT NULL,
      challenge TEXT NOT NULL,
      solution TEXT NOT NULL,
      features JSONB NOT NULL DEFAULT '[]'::jsonb,
      journey JSONB NOT NULL DEFAULT '[]'::jsonb,
      design TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    ALTER TABLE projects ADD COLUMN IF NOT EXISTS image TEXT NOT NULL DEFAULT '/portfolio/nexus-ai-hub.png';

    CREATE TABLE IF NOT EXISTS team_members (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL UNIQUE,
      role TEXT NOT NULL,
      title TEXT NOT NULL,
      expertise JSONB NOT NULL DEFAULT '[]'::jsonb,
      bio TEXT NOT NULL,
      image TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS faqs (
      id SERIAL PRIMARY KEY,
      question TEXT NOT NULL UNIQUE,
      answer TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS project_inquiries (
      id SERIAL PRIMARY KEY,
      inquiry_type TEXT NOT NULL DEFAULT 'contact',
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      company TEXT,
      phone TEXT,
      service TEXT,
      services TEXT,
      scope TEXT,
      timeline TEXT,
      budget TEXT,
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'received',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    DROP TABLE IF EXISTS products;
  `).then(() => {
      globalThis.__beelSchemaReady = true;
    }).catch((err) => {
      globalThis.__beelSchemaPromise = null;
      throw err;
    });
  }
  await globalThis.__beelSchemaPromise;
}

export async function getServices() {
  const pool = getPool();
  const { rows } = await pool.query('SELECT * FROM services ORDER BY sort_order ASC');
  return rows;
}

export async function getServiceBySlug(slug) {
  const pool = getPool();
  const { rows } = await pool.query('SELECT * FROM services WHERE slug = $1 LIMIT 1', [slug]);
  return rows[0] || null;
}

export async function getProjects(category = 'All') {
  const pool = getPool();
  const { rows } = await pool.query('SELECT * FROM projects ORDER BY sort_order ASC');
  if (!category || category === 'All') return rows;
  if (category === 'Web Projects') {
    return rows.filter(p => ['Web Projects', 'Websites', 'Web Apps', 'Business Software', 'E-commerce'].includes(p.category));
  }
  if (category === 'Mobile Apps') {
    return rows.filter(p => p.category === 'Mobile Apps' || (Array.isArray(p.tags) && p.tags.some(t => /mobile|ios|android/i.test(t))));
  }
  return rows.filter(p => p.category === category);
}

export async function getProjectBySlug(slug) {
  const pool = getPool();
  const { rows } = await pool.query('SELECT * FROM projects WHERE slug = $1 LIMIT 1', [slug]);
  return rows[0] || null;
}

export async function getTeamMembers() {
  const pool = getPool();
  const { rows } = await pool.query('SELECT * FROM team_members ORDER BY sort_order ASC');
  return rows;
}

export async function getFaqs() {
  const pool = getPool();
  const { rows } = await pool.query('SELECT * FROM faqs ORDER BY sort_order ASC');
  return rows;
}

export async function createInquiry(payload) {
  const pool = getPool();
  const {
    inquiry_type = 'contact',
    name,
    email,
    company = null,
    phone = null,
    service = null,
    services = null,
    scope = null,
    timeline = null,
    budget = null,
    message
  } = payload;

  const { rows } = await pool.query(
    `INSERT INTO project_inquiries
      (inquiry_type, name, email, company, phone, service, services, scope, timeline, budget, message)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
     RETURNING id, inquiry_type, name, email, status, created_at`,
    [inquiry_type, name, email, company, phone, service, services, scope, timeline, budget, message]
  );
  return rows[0];
}

export async function getInquiries(limit = 100) {
  const pool = getPool();
  const safeLimit = Math.min(Math.max(Number(limit) || 100, 1), 500);
  const { rows } = await pool.query(
    `SELECT id, inquiry_type, name, email, company, phone, service, services, scope, timeline, budget, message, status, created_at
     FROM project_inquiries
     ORDER BY created_at DESC
     LIMIT $1`,
    [safeLimit]
  );
  return rows;
}

const ALLOWED_INQUIRY_STATUSES = ['received', 'reviewed', 'replied', 'archived'];

export async function updateInquiryStatus(id, status) {
  const cleanStatus = String(status || '').trim().toLowerCase();
  if (!ALLOWED_INQUIRY_STATUSES.includes(cleanStatus)) {
    throw new Error('Invalid inquiry status.');
  }
  const pool = getPool();
  const { rows } = await pool.query(
    `UPDATE project_inquiries
     SET status = $2
     WHERE id = $1
     RETURNING id, inquiry_type, name, email, company, phone, service, services, scope, timeline, budget, message, status, created_at`,
    [Number(id), cleanStatus]
  );
  return rows[0] || null;
}

export async function deleteInquiry(id) {
  const pool = getPool();
  const { rows } = await pool.query(
    `DELETE FROM project_inquiries WHERE id = $1 RETURNING id`,
    [Number(id)]
  );
  return rows[0] || null;
}

export async function getDbTelemetry() {
  const pool = getPool();
  const start = Date.now();
  const metaRes = await pool.query(`
    SELECT
      current_database() AS database_name,
      current_user AS db_user,
      version() AS pg_version,
      NOW() AS server_time
  `);
  const latencyMs = Date.now() - start;

  const countsRes = await pool.query(`
    SELECT
      (SELECT COUNT(*)::int FROM services) AS services_count,
      (SELECT COUNT(*)::int FROM projects) AS projects_count,
      (SELECT COUNT(*)::int FROM team_members) AS team_count,
      (SELECT COUNT(*)::int FROM faqs) AS faqs_count,
      (SELECT COUNT(*)::int FROM project_inquiries) AS inquiries_count
  `);

  const recentInquiries = await pool.query(`
    SELECT id, inquiry_type, service, services, budget, status, created_at
    FROM project_inquiries
    ORDER BY created_at DESC
    LIMIT 5
  `);

  const meta = metaRes.rows[0];
  return {
    connected: true,
    provider: 'Neon Serverless PostgreSQL',
    region: 'us-east-2 (AWS)',
    database: meta.database_name,
    version: String(meta.pg_version).split(' ').slice(0, 2).join(' '),
    latencyMs,
    serverTime: meta.server_time,
    counts: countsRes.rows[0],
    recentInquiries: recentInquiries.rows
  };
}
