import ParticleText from '@/components/ParticleText';
import DiscussProjectForm from '@/components/DiscussProjectForm';

export const metadata = { title: 'Discuss Project — beel' };

export default function DiscussProjectPage() {
  return (
    <>
      <section className="page-hero" data-bg="cream">
        <div className="wrap page-hero-grid">
          <div>
            <span className="eyebrow">Project Configurator // Engineering Brief</span>
            <h1>Discuss your project. <span className="it ul">Scope with clarity.</span></h1>
            <p className="lead">Select your required capabilities, engagement scope, timeline, and budget range. Our solutions architects respond within 4 hours.</p>
          </div>
          <ParticleText text="scope." serif />
        </div>
      </section>

      <section className="section" data-bg="cream2">
        <div className="wrap">
          <DiscussProjectForm />
        </div>
      </section>
    </>
  );
}
