import { NextResponse } from 'next/server';
import { ensureSchema, getDbTelemetry } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await ensureSchema();
    const telemetry = await getDbTelemetry();
    return NextResponse.json({ ok: true, ...telemetry });
  } catch (error) {
    return NextResponse.json(
      { ok: false, connected: false, error: error.message || 'Database connection failed' },
      { status: 500 }
    );
  }
}
