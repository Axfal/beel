import { NextResponse } from 'next/server';
import { ensureSchema, getServices } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await ensureSchema();
    const data = await getServices();
    return NextResponse.json({ ok: true, services: data });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
}
