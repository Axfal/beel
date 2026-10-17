import {Link} from 'react-router-dom';
import {ArrowLeft,ArrowUpRight,Check} from 'lucide-react';
import {PageHero,Reveal,SectionHeading,ProjectCard,CTA,Button} from './ui';
import {projects} from '../data/content';

export default function ProjectCaseStudy({project:p}){
  return <>
    <PageHero eyebrow={`${p.category.toUpperCase()} / ${p.concept ? 'CONCEPT STUDY' : 'PROJECT SHOWCASE'}`} title={p.name} text={p.subtitle}/>
    <section className="wrap case-introduction">
      <Link className="text-link" to="/portfolio"><ArrowLeft size={16}/>All projects</Link>
      <dl className="case-facts">{[['Industry',p.industry],['Platform',p.platform],['Focus',p.scope]].map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      <Reveal className={`case-design-board ${p.color}`}><a href={p.image} target="_blank" rel="noreferrer" aria-label={`Open full ${p.name} interface design`}><img src={p.image} width={p.imageWidth} height={p.imageHeight} alt={`${p.name} complete interface screens`} fetchPriority="high"/><span className="case-open">View full design <ArrowUpRight size={16}/></span></a></Reveal>
    </section>
    <section className="section wrap project-overview case-overview">
      <Reveal><p className="eyebrow">THE PRODUCT</p><h2>{p.subtitle}</h2><p>{p.overview}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></Reveal>
      <div><Reveal><p className="eyebrow">THE CHALLENGE</p><h3>{p.challenge}</h3></Reveal><Reveal><p className="eyebrow">THE APPROACH</p><p>{p.solution}</p></Reveal></div>
    </section>
    <section className="section wrap"><SectionHeading eyebrow="INSIDE THE EXPERIENCE" title="The details that make it work." text="Each module has a clear purpose, with consistent patterns across the complete experience."/><div className="case-feature-grid">{p.features.map(([title,text],i)=><Reveal className="case-feature" key={title}><span>{String(i+1).padStart(2,'0')}</span><h3>{title}</h3><p>{text}</p></Reveal>)}</div></section>
    <section className="section wrap case-workflow"><Reveal><p className="eyebrow">A CONNECTED JOURNEY</p><h2>From the first action<br/>to the next step.</h2><p>{p.design}</p></Reveal><ol>{p.journey.map((step,i)=><li key={step}><span>{String(i+1).padStart(2,'0')}</span><h3>{step}</h3><Check size={18}/></li>)}</ol></section>
    <section className="wrap case-enquiry"><div><p className="eyebrow">YOUR BUSINESS. YOUR REQUIREMENTS.</p><h3>Build something like {p.name}.</h3><p>We can shape the design, modules and integrations around your own product. Talk to us about platforms, scope and the way your team works.</p></div><Button to="/contact">Discuss a Similar Project</Button></section>
    <section className="section wrap"><SectionHeading eyebrow="KEEP EXPLORING" title="More projects, different challenges." action={['All projects','/portfolio']}/><div className="project-grid">{projects.filter(x=>x.slug!==p.slug).slice(0,2).map(x=><ProjectCard key={x.slug} project={x}/>)}</div></section>
    <CTA/>
  </>;
}
