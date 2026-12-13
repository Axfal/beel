import AdminInquiriesBoard from '@/components/AdminInquiriesBoard';
import { ensureSchema, getInquiries } from '@/lib/db';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Admin Inquiries — beel',
  robots: { index: false, follow: false }
};

export default async function AdminPage() {
  let inquiries = [];
  let dbError = null;

  try {
    await ensureSchema();
    inquiries = await getInquiries(200);
  } catch (err) {
    dbError = err.message;
  }

  return (
    <>
      <section className="page-hero" data-bg="cream">
        <div className="wrap">
          <span className="eyebrow">Operations &amp; Lead Records</span>
          <h1>Client inquiries &amp; <span className="it">project briefs.</span></h1>
          <p className="lead">
            Live submissions from the Contact and Discuss Project forms stored in your database. Review messages, update statuses, or reply directly.
          </p>
        </div>
      </section>

      <section className="section" data-bg="cream2">
        <div className="wrap">
          {dbError ? (
            <div className="form-card">
              <h2 style={{ fontSize: '24px' }}>Database connection unavailable</h2>
              <p style={{ marginTop: '10px', color: 'var(--rust)' }}>{dbError}</p>
            </div>
          ) : (
            <AdminInquiriesBoard initialInquiries={inquiries} />
          )}
        </div>
      </section>
    </>
  );
}
