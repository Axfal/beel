import { NextResponse } from 'next/server';
import { ensureSchema, createInquiry, getInquiries } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    await ensureSchema();
    const { searchParams } = new URL(request.url);
    const limit = Number(searchParams.get('limit')) || 100;
    const rows = await getInquiries(limit);
    return NextResponse.json({ ok: true, inquiries: rows });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const inquiry_type = body.inquiry_type === 'project_brief' ? 'project_brief' : 'contact';
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    const message = String(body.message || '').trim();

    if (body.website || body.honeypot) {
      return NextResponse.json({ ok: true, ignored: true });
    }
    if (name.length < 2) {
      return NextResponse.json({ ok: false, error: 'Name must be at least 2 characters.' }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ ok: false, error: 'Valid email address is required.' }, { status: 400 });
    }
    if (message.length < 15) {
      return NextResponse.json({ ok: false, error: 'Please enter at least 15 characters describing your project.' }, { status: 400 });
    }

    await ensureSchema();
    const record = await createInquiry({
      inquiry_type,
      name,
      email,
      company: body.company ? String(body.company).trim() : null,
      phone: body.phone ? String(body.phone).trim() : null,
      service: body.service ? String(body.service).trim() : null,
      services: body.services ? String(body.services).trim() : null,
      scope: body.scope ? String(body.scope).trim() : null,
      timeline: body.timeline ? String(body.timeline).trim() : null,
      budget: body.budget ? String(body.budget).trim() : null,
      message
    });

    return NextResponse.json({ ok: true, inquiry: record }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error.message || 'Failed to save inquiry.' },
      { status: 500 }
    );
  }
}
