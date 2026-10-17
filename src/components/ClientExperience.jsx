import {useState} from 'react';
import {MessageSquare,Layers,LifeBuoy,Quote,ArrowLeft,ArrowRight,ArrowUpRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import {Reveal,SectionHeading} from './ui';
import {clientFeedback} from '../data/clientFeedback';

const highlights = [
  [MessageSquare,'A conversation, not a handoff.','We start by understanding your business, keep decisions clear and make space for your feedback throughout the project.','Open communication'],
  [Layers,'Care in the details.','From the first screen to the final handover, we focus on useful design, readable code and the way your product will work every day.','Design & development'],
  [LifeBuoy,'A clear next chapter.','We plan the handover with you, explain what comes next and scope ongoing support around the needs of your product.','Launch & support'],
];

export default function ClientExperience(){
  const[index,setIndex]=useState(0);
  const feedback=clientFeedback[index%Math.max(1,clientFeedback.length)];
  return <section className="section wrap client-experience" id="client-experience">
    <SectionHeading eyebrow={feedback?'CLIENT PERSPECTIVES':'WORKING WITH BEEL'} title={feedback?'Good work. In their words.':<>Good software starts with<br/>a good working relationship.</>} text={feedback?'The people behind the projects, on working with our team.':'Clear communication, care in the work and a shared understanding of what comes next.'}/>
    {feedback?<Reveal className="client-quote-card">
      <div className="client-quote-marker"><Quote size={34} strokeWidth={1.3}/><span>{feedback.project}</span></div>
      <figure key={feedback.id} aria-live="polite"><blockquote>{feedback.quote}</blockquote><figcaption><span className="client-initials" aria-hidden="true">{feedback.name.split(' ').map(n=>n[0]).slice(0,2).join('')}</span><div><strong>{feedback.name}</strong><span>{[feedback.role,feedback.company].filter(Boolean).join(' · ')}</span></div></figcaption></figure>
      {clientFeedback.length>1&&<div className="client-quote-controls"><span>{String(index+1).padStart(2,'0')} / {String(clientFeedback.length).padStart(2,'0')}</span><button className="icon-button" aria-label="Previous client testimonial" onClick={()=>setIndex((index-1+clientFeedback.length)%clientFeedback.length)}><ArrowLeft size={18}/></button><button className="icon-button" aria-label="Next client testimonial" onClick={()=>setIndex((index+1)%clientFeedback.length)}><ArrowRight size={18}/></button></div>}
    </Reveal>:<div className="client-experience-grid">{highlights.map(([Icon,title,text,label])=><Reveal className="client-experience-card" key={title}><div className="client-card-top"><Icon size={24} strokeWidth={1.5}/><span className="client-card-category">{label}</span></div><h3>{title}</h3><p>{text}</p></Reveal>)}</div>}
    <div className="client-experience-bottom"><p>A website, an app or a complex workflow.<br/>Let’s start with what matters to you.</p><Link className="text-link" to="/contact">Tell us about your project <ArrowUpRight size={18}/></Link></div>
  </section>;
}
