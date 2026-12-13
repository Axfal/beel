import { NextResponse } from 'next/server';
import { ensureSchema, updateInquiryStatus, deleteInquiry } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const numId = Number(id);
    if (!Number.isInteger(numId) || numId <= 0) {
      return NextResponse.json({ ok: false, error: 'Invalid inquiry ID.' }, { status: 400 });
    }
    const body = await request.json();
    await ensureSchema();
    const updated = await updateInquiryStatus(numId, body.status);
    if (!updated) {
      return NextResponse.json({ ok: false, error: 'Inquiry record not found.' }, { status: 404 });
    }
    return NextResponse.json({ ok: true, inquiry: updated });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error.message || 'Failed to update status.' }, { status: 400 });
  }
}

export async function DELETE(_request, { params }) {
  try {
    const { id } = await params;
    const numId = Number(id);
    if (!Number.isInteger(numId) || numId <= 0) {
      return NextResponse.json({ ok: false, error: 'Invalid inquiry ID.' }, { status: 400 });
    }
    await ensureSchema();
    const deleted = await deleteInquiry(numId);
    if (!deleted) {
      return NextResponse.json({ ok: false, error: 'Inquiry record not found.' }, { status: 404 });
    }
    return NextResponse.json({ ok: true, deletedId: deleted.id });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error.message || 'Failed to delete inquiry.' }, { status: 500 });
  }
}
