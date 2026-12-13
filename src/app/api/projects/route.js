import { NextResponse } from 'next/server';
import { ensureSchema, getProjects } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    await ensureSchema();
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category') || 'All';
    const data = await getProjects(category);
    return NextResponse.json({ ok: true, projects: data });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
}
