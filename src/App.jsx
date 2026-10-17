import {Component, Suspense, lazy, useEffect} from 'react';
import {Routes, Route, useLocation} from 'react-router-dom';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {Navbar, Footer, IntroLoader, GlobalMotion} from './components/Layout';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/Pages').then(m => ({default: m.About})));
const Services = lazy(() => import('./pages/Pages').then(m => ({default: m.Services})));
const ServiceDetail = lazy(() => import('./pages/Pages').then(m => ({default: m.ServiceDetail})));
const Portfolio = lazy(() => import('./pages/Portfolio'));
const ProjectDetail = lazy(() => import('./pages/Pages').then(m => ({default: m.ProjectDetail})));
const Technologies = lazy(() => import('./pages/Pages').then(m => ({default: m.Technologies})));
const Careers = lazy(() => import('./pages/Pages').then(m => ({default: m.Careers})));
const Contact = lazy(() => import('./pages/Contact'));
const DiscussProject = lazy(() => import('./pages/DiscussProject'));
const Legal = lazy(() => import('./pages/Pages').then(m => ({default: m.Legal})));
const NotFound = lazy(() => import('./pages/Pages').then(m => ({default: m.NotFound})));

class ErrorBoundary extends Component {
  state = {error: false};
  static getDerivedStateFromError() { return {error: true}; }
  render() {
    return this.state.error ? (
      <main className="wrap page-hero">
        <h1>Let's try that again.</h1>
        <p>The page could not load. Please refresh to continue.</p>
        <button className="button" onClick={() => location.reload()}>Refresh page</button>
      </main>
    ) : this.props.children;
  }
}

const names = {
  '/': 'We build software for the future',
  '/about': 'Our Story & Architecture',
  '/services': 'Services — Custom Software, AI, Cloud, Automation',
  '/portfolio': 'Portfolio — Web & Mobile Projects',
  '/discuss-project': 'Discuss Your Project — Engineering Brief',
  '/technologies': 'Our Technology & Stack',
  '/careers': 'Careers & Culture',
  '/contact': 'Contact Beel Officials',
  '/privacy': 'Privacy Policy',
  '/terms': 'Terms & Conditions'
};

export default function App() {
  const location = useLocation();
  const reduced = useReducedMotion();

  useEffect(() => {
    const label = names[location.pathname] || location.pathname.split('/').pop().replaceAll('-', ' ');
    const title = `${label} — Beel Officials`;
    document.title = title;
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = title;
    const description = `${label}. Beel Officials designs and builds custom software, AI models, cloud infrastructure, automation, web and mobile applications for the future.`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.content = description;
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.content = description;
  }, [location.pathname]);

  return (
    <ErrorBoundary>
      <IntroLoader key={location.pathname} />
      <Navbar />
      <GlobalMotion />
      <AnimatePresence mode="wait">
        <motion.main 
          id="main" 
          key={location.pathname} 
          initial={reduced ? false : {opacity: 0, y: 10}} 
          animate={{opacity: 1, y: 0}} 
          exit={reduced ? {} : {opacity: 0, y: -8}} 
          transition={{duration: 0.18}}
        >
          <Suspense fallback={<div className="page-skeleton" role="status" aria-label="Loading page"><div/><div/><div/></div>}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/:slug" element={<ServiceDetail />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/portfolio/:slug" element={<ProjectDetail />} />
              <Route path="/discuss-project" element={<DiscussProject />} />
              <Route path="/technologies" element={<Technologies />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy" element={<Legal />} />
              <Route path="/terms" element={<Legal />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </motion.main>
      </AnimatePresence>
      <Footer />
    </ErrorBoundary>
  );
}
