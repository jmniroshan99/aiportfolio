import { useState } from 'react';
import { ArrowDown, ArrowDownToLine, ArrowRight, ArrowUpRight, Braces, Code2, Database, Github, HeartPulse, Layers3, Linkedin, Mail, MapPin, Network, Search, Smartphone, Workflow, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profile } from '../data/profile';
import { projects, filters, type ProjectFilter } from '../data/projects';
import { usePageMetadata } from '../hooks/usePageMetadata';
import ProjectVisual, { HeroVisual } from '../components/ProjectVisual';
import Contact from '../components/Contact';
import TechnicalSkills from '../components/TechnicalSkills';
import { Portrait, AdditionalPreview } from '../components/SuppliedImage';
import { CurrentlyLearning, Journey } from '../components/ProfessionalDevelopment';
import DigitalHealth from '../components/DigitalHealth';

export default function HomePage() {
  usePageMetadata('JM Niroshan | AI Full Stack Developer Sri Lanka', 'HICT undergraduate and AI Full Stack Developer in Sri Lanka. Explore React, Spring Boot, Flutter, digital health projects, and cloud learning. Open to software engineering internships.');
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [query, setQuery] = useState('');
  const shown = projects.filter(project => (filter === 'all' || project.filters.includes(filter)) && `${project.name} ${project.title} ${project.summary} ${project.stack.join(' ')}`.toLowerCase().includes(query.trim().toLowerCase()));
  return <main id="main-content" tabIndex={-1} className="page-enter">
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-person hero-profile"><Portrait/><div className="hero-profile-details"><strong>{profile.name}</strong><span className="hero-profile-title">{profile.title}</span><p><MapPin size={13} aria-hidden="true"/> HICT undergraduate · {profile.location}</p></div></div>
          <div className="eyebrow hero-eyebrow"><span className="small-square"/> CODE WITH INTELLIGENCE. BUILD WITH PURPOSE.</div>
          <h1>Building Intelligent,<br/><em>Scalable &amp; Human-Centered</em> Digital Solutions</h1>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-actions"><a className="button primary" href="#projects">Explore My Projects <ArrowUpRight size={18}/></a><a className="button secondary" href={profile.cv} download>Download CV <ArrowDownToLine size={18}/></a></div>
          <div className="hero-social"><a href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={17}/> View GitHub <ArrowUpRight size={13}/></a><a href="#contact"><Mail size={17}/> Contact Me <ArrowUpRight size={13}/></a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={16}/> LinkedIn <ArrowUpRight size={13}/></a></div>
        </div>
        <div className="hero-showcase"><HeroVisual/><div className="availability-card"><span className="availability-dot"/><div><strong>Ready for the next opportunity</strong><p>{profile.availability}</p></div><ArrowUpRight size={20}/></div></div>
      </div>
      <div className="container hero-bottom"><span>FULL STACK · DIGITAL HEALTH · MOBILE · AI · CLOUD</span><a href="#projects">Scroll to explore <ArrowDown size={15}/></a></div>
    </section>
    <div className="stack-strip"><div className="container"><span className="stack-caption">MY DEVELOPMENT TOOLKIT</span><span><Code2/> React &amp; TypeScript</span><span><Braces/> Spring Boot</span><span><Smartphone/> Flutter &amp; Dart</span><span><Database/> PostgreSQL</span><span><HeartPulse/> Digital Health</span></div></div>
    <section id="projects" className="section projects-section" aria-labelledby="projects-title"><div className="container">
      <div className="section-heading heading-inline"><div><span className="eyebrow">01 / SELECTED WORK</span><h2 id="projects-title">Ideas into interfaces.<br/>Problems into possibilities<span>.</span></h2></div><p>{projects.length} projects across healthcare, business operations, desktop, web and mobile.</p></div>
      <div className="project-toolbar"><div className="project-filters" role="group" aria-label="Filter projects">{filters.map(item => <button type="button" key={item.id} onClick={() => setFilter(item.id)} aria-pressed={filter === item.id} className={filter === item.id ? 'selected' : ''}>{item.label}{item.id === 'all' && <span>{String(projects.length).padStart(2, '0')}</span>}</button>)}</div>
        <div className="project-search"><Search size={17} aria-hidden="true"/><label className="sr-only" htmlFor="project-search-input">Search projects</label><input id="project-search-input" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search projects or technologies"/>{query && <button type="button" onClick={() => setQuery('')} aria-label="Clear project search"><X size={16}/></button>}</div></div>
      <p className="project-count" role="status" aria-live="polite">{shown.length} {shown.length === 1 ? 'project' : 'projects'}{query.trim() && ` matching “${query.trim()}”`}</p>
      <div className="project-grid">{shown.map(project => <article key={project.id} className={`project-card ${project.id === 'govcare' ? 'featured-project' : ''}`}>
        <Link to={`/projects/${project.id}`} className="project-image-link" tabIndex={-1} aria-hidden="true"><ProjectVisual id={project.id}/></Link>
        <div className="project-body"><div className="project-meta"><span>{project.category}</span><span>{project.number}</span></div><h3><Link to={`/projects/${project.id}`}>{project.name}<ArrowUpRight/></Link></h3><p>{project.summary}</p><div className="tags">{project.stack.slice(0, 4).map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-foot"><span><i/>{project.status}</span><Link to={`/projects/${project.id}`} aria-label={`Read ${project.name} case study`}>View case study <ArrowRight size={16}/></Link></div><div className="project-external">{project.repo && <a href={project.repo} target="_blank" rel="noopener noreferrer"><Github size={14}/> GitHub <ArrowUpRight size={12}/></a>}{project.live && <a href={project.live} target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight size={14}/></a>}{project.download && <a href={project.download} target="_blank" rel="noopener noreferrer"><ArrowDownToLine size={14}/> Download for Windows <ArrowUpRight size={14}/></a>}</div></div>
      </article>)}</div>
      {shown.length === 0 && <div className="empty-projects"><Search size={27}/><h3>No matching projects</h3><p>Try a project name or technology, or reset the filters.</p><button type="button" className="button secondary" onClick={() => { setQuery(''); setFilter('all'); }}>Show all projects</button></div>}
      <AdditionalPreview/>
      <a className="text-link more-code" href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={17}/> Explore more on GitHub <ArrowUpRight size={16}/></a>
    </div></section>
    <section id="about" className="section about-section"><div className="container about-grid"><div><span className="eyebrow">02 / THE PERSON BEHIND THE CODE</span><h2>Technology with<br/>a human purpose<span>.</span></h2><p className="about-lead">I’m Niroshan—a developer who likes understanding the workflow before writing the code.</p><p>My background in Health Information and Communication Technology connects software engineering with the people and processes it supports. I work across interfaces, APIs, databases, and access-control workflows.</p><p>I’m developing my skills in AI integration, cloud computing, and cross-platform applications, with a particular interest in responsible digital health.</p><div className="profile-summary"><span className="eyebrow">AT A GLANCE</span><dl><div><dt>Based in</dt><dd>{profile.location}</dd></div><div><dt>Education</dt><dd>HICT undergraduate · Expected 2027</dd></div><div><dt>Looking for</dt><dd>Internships &amp; entry-level developer roles</dd></div></dl><div className="tags">{profile.specializations.map(item => <span key={item}>{item}</span>)}</div></div><a href={profile.cv} download className="text-link">Download my latest CV <ArrowDownToLine size={17}/></a></div>
      <div className="about-principles"><div className="about-profile"><Portrait large/><div><strong>JM Niroshan</strong><span>Developer. Curious learner.</span><small>CODE WITH CONTEXT.</small></div></div><div className="principle"><Workflow/><div><h3>Understand the workflow</h3><p>Start with the problem and the people using the system.</p></div></div><div className="principle"><Layers3/><div><h3>Connect the whole stack</h3><p>Think through the interface, API, data, and permissions.</p></div></div><div className="principle"><Network/><div><h3>Keep learning, deliberately</h3><p>Explore new tools with clear limitations and real use cases.</p></div></div></div>
    </div></section>
    <TechnicalSkills/>
    <CurrentlyLearning/>
    <DigitalHealth/>
    <Journey/>
    <Contact/>
  </main>;
}
