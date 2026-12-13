import fs from 'node:fs';
import path from 'node:path';
import { ensureSchema, getPool } from '../src/lib/db.js';
import { seedServices, seedProjects, seedTeam, seedFaqs } from '../src/lib/seed-data.js';

// Load .env.local when run directly via `node scripts/seed-db.mjs`
const envPath = path.resolve(process.cwd(), '.env.local');
if (!process.env.DATABASE_URL && fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const match = line.match(/^DATABASE_URL\s*=\s*"?([^"]+)"?/);
    if (match) process.env.DATABASE_URL = match[1].trim();
  }
}

async function seed() {
  console.log('Connecting to Neon PostgreSQL...');
  await ensureSchema();
  const pool = getPool();

  const activeServiceSlugs = seedServices.map((s) => s.slug);
  await pool.query(`DELETE FROM services WHERE slug <> ALL($1::text[])`, [activeServiceSlugs]);

  for (let i = 0; i < seedServices.length; i++) {
    const s = seedServices[i];
    await pool.query(
      `INSERT INTO services (slug, name, short_name, tagline, description, capabilities, tech, stat, stat_label, sort_order)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
       ON CONFLICT (slug) DO UPDATE SET
         name = EXCLUDED.name,
         short_name = EXCLUDED.short_name,
         tagline = EXCLUDED.tagline,
         description = EXCLUDED.description,
         capabilities = EXCLUDED.capabilities,
         tech = EXCLUDED.tech,
         stat = EXCLUDED.stat,
         stat_label = EXCLUDED.stat_label,
         sort_order = EXCLUDED.sort_order`,
      [s.slug, s.name, s.shortName, s.tagline, s.description, JSON.stringify(s.capabilities), JSON.stringify(s.tech), s.stat, s.statLabel, i]
    );
  }

  for (let i = 0; i < seedProjects.length; i++) {
    const p = seedProjects[i];
    await pool.query(
      `INSERT INTO projects (slug, name, subtitle, category, industry, platform, scope, image, tags, overview, challenge, solution, features, journey, design, sort_order)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16)
       ON CONFLICT (slug) DO UPDATE SET
         name = EXCLUDED.name,
         subtitle = EXCLUDED.subtitle,
         category = EXCLUDED.category,
         industry = EXCLUDED.industry,
         platform = EXCLUDED.platform,
         scope = EXCLUDED.scope,
         image = EXCLUDED.image,
         tags = EXCLUDED.tags,
         overview = EXCLUDED.overview,
         challenge = EXCLUDED.challenge,
         solution = EXCLUDED.solution,
         features = EXCLUDED.features,
         journey = EXCLUDED.journey,
         design = EXCLUDED.design,
         sort_order = EXCLUDED.sort_order`,
      [
        p.slug, p.name, p.subtitle, p.category, p.industry, p.platform, p.scope,
        p.image || '/portfolio/nexus-ai-hub.png',
        JSON.stringify(p.tags), p.overview, p.challenge, p.solution,
        JSON.stringify(p.features), JSON.stringify(p.journey), p.design, i
      ]
    );
  }

  for (let i = 0; i < seedTeam.length; i++) {
    const m = seedTeam[i];
    await pool.query(
      `INSERT INTO team_members (name, role, title, expertise, bio, image, sort_order)
       VALUES ($1,$2,$3,$4,$5,$6,$7)
       ON CONFLICT (name) DO UPDATE SET
         role = EXCLUDED.role,
         title = EXCLUDED.title,
         expertise = EXCLUDED.expertise,
         bio = EXCLUDED.bio,
         image = EXCLUDED.image,
         sort_order = EXCLUDED.sort_order`,
      [m.name, m.role, m.title, JSON.stringify(m.expertise), m.bio, m.image, i]
    );
  }

  await pool.query(`DELETE FROM faqs WHERE question LIKE '%Arbisoft%' OR question LIKE '%Cogent%'`);

  for (let i = 0; i < seedFaqs.length; i++) {
    const [q, a] = seedFaqs[i];
    await pool.query(
      `INSERT INTO faqs (question, answer, sort_order)
       VALUES ($1,$2,$3)
       ON CONFLICT (question) DO UPDATE SET
         answer = EXCLUDED.answer,
         sort_order = EXCLUDED.sort_order`,
      [q, a, i]
    );
  }

  const res = await pool.query(`
    SELECT
      (SELECT COUNT(*)::int FROM services) AS services,
      (SELECT COUNT(*)::int FROM projects) AS projects,
      (SELECT COUNT(*)::int FROM team_members) AS team,
      (SELECT COUNT(*)::int FROM faqs) AS faqs,
      (SELECT COUNT(*)::int FROM project_inquiries) AS inquiries
  `);
  console.log('Neon PostgreSQL seeded successfully:', res.rows[0]);
  await pool.end();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
