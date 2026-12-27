import { ArrowDownToLine, ArrowLeft, ArrowRight, ArrowUpRight, Braces, Database, Github, Layers3, Monitor, ShieldCheck } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { projects, type Project, type ProjectId } from '../data/projects';
import { usePageMetadata } from '../hooks/usePageMetadata';
import ProjectVisual from '../components/ProjectVisual';
import NotFoundPage from './NotFoundPage';

const architectures: Partial<Record<ProjectId, { nodes: [string, string][]; note: string }>> = {
  govcare: { nodes: [['Interface', 'React + TypeScript'], ['REST API', 'Spring Boot'], ['Persistence', 'PostgreSQL + Flyway']], note: 'Server-side authorization · JWT · Roles & permissions' },
  jmsaveit: { nodes: [['Windows app', 'C# · .NET Framework · WebView2'], ['Local API', 'NestJS + Node.js'], ['Local storage', 'SQLite']], note: 'Media processing on the PC · yt-dlp · FFprobe · FFmpeg' },
  nurseflow: { nodes: [['Web interface', 'Next.js App Router'], ['Staff access', 'Better Auth + ward roles'], ['Records', 'PostgreSQL']], note: 'Local PostgreSQL or Netlify Database · Versioned duty rules' },
  tenuli: { nodes: [['Web interface', 'React + TypeScript + Vite'], ['Application services', 'Supabase'], ['Persistence', 'PostgreSQL']], note: 'Frontend hosting: Netlify · GitHub-linked continuous deployment' },
  insuredrive: { nodes: [['Interface', 'Flutter Web + Dart'], ['Auth & services', 'Supabase + Edge Functions'], ['Persistence', 'PostgreSQL + RLS']], note: 'Reminder / FCM integration remains an architecture concept in the CV' },
  portfolio: { nodes: [['Interface', 'React + TypeScript'], ['Navigation', 'React Router'], ['Content', 'Typed local data']], note: 'Static prerendering · Theme tokens · Accessible components' },
};

function Architecture({ id }: { id: ProjectId }) {
  const architecture = architectures[id];
  if (!architecture) return null;
  const icons = [Monitor, Braces, id === 'portfolio' ? Layers3 : Database];
  return <div className="architecture" aria-label="Application architecture">{architecture.nodes.map(([title, detail], index) => {
    const Icon = icons[index];
    return <div className="architecture-step" key={title}><Icon/><strong>{title}</strong><span>{detail}</span>{index < 2 && <ArrowRight className="architecture-flow" aria-hidden="true"/>}</div>;
  })}<div className="architecture-note"><ShieldCheck size={15}/>{architecture.note}</div></div>;
}

export default function CaseStudyPage() {
  const { slug } = useParams();
  const project = projects.find(item => item.id === slug);
  return project ? <ProjectStudy project={project} key={project.id}/> : <NotFoundPage/>;
}

function ProjectStudy({ project }: { project: Project }) {
  usePageMetadata(`${project.name} — Case Study | JM Niroshan`, project.summary);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return <main id="main-content" tabIndex={-1} className="page-enter" key={project.id}>
    <section className="case-hero container"><Link to="/#projects" className="back-link"><ArrowLeft size={17}/> All projects</Link><div className="case-title-row"><span className="eyebrow">{project.number} / {project.category}</span><span className="status-pill"><i/>{project.status}</span></div><h1>{project.name}<span>.</span></h1><p className="case-subtitle">{project.title}</p><p className="case-summary">{project.summary}</p><div className="case-info"><div><span>MY FOCUS</span><strong>{project.role}</strong></div><div><span>TECHNOLOGIES</span><div className="tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div></div></div><ProjectVisual id={project.id} large/>
      <div className="case-actions">
        {project.download && <a className="button primary" href={project.download} target="_blank" rel="noopener noreferrer"><ArrowDownToLine size={17}/> Download for Windows <ArrowUpRight size={16}/></a>}
        {project.repo && <a className="button secondary" href={project.repo} target="_blank" rel="noopener noreferrer"><Github size={17}/> View GitHub <ArrowUpRight size={16}/></a>}{project.live && <a className="button primary" href={project.live} target="_blank" rel="noopener noreferrer">Live demonstration <ArrowUpRight size={17}/></a>}</div>
    </section>
    <div className="container case-layout"><aside className="case-sidebar"><span className="eyebrow">IN THIS CASE STUDY</span><nav aria-label="Case study contents">{project.sections.map(section => <a href={`#${section.id}`} key={section.id}>{section.title}</a>)}</nav>{project.repo && <a className="text-link" href={project.repo} target="_blank" rel="noopener noreferrer"><Github size={16}/> View repository <ArrowUpRight size={14}/></a>}{project.reference && <a className="text-link" href={project.reference} target="_blank" rel="noopener noreferrer">Previous portfolio <ArrowUpRight size={14}/></a>}{project.id === 'fihst' && <p className="case-source-note">A public repository link has not been supplied for this project.</p>}{!project.live && (project.repo || project.id === 'fihst') && <p className="case-source-note">{project.id === 'tenuli' ? 'Live deployment is recorded in my CV. A verified public demo URL is not linked yet.' : 'A public live demonstration is not linked for this project.'}</p>}</aside><div className="case-content">
      {project.sections.map(section => <section id={section.id} className="case-section" key={section.id}><h2>{section.title}</h2>{section.paragraphs?.map(paragraph => <p key={paragraph}>{paragraph}</p>)}{section.items && <ul>{section.items.map(item => <li key={item}>{item}</li>)}</ul>}
        {section.id === 'architecture' && <Architecture id={project.id}/>}
      </section>)}
      {project.id === 'govcare' && <div className="evidence-note"><span className="eyebrow">EVIDENCE & SCOPE</span><p>Architecture and selected workflow details were checked against the public repository. Personal contributions and research experience are based on the supplied CVs. This portfolio is not a clinical validation report.</p><a href="https://github.com/jmniroshan99/govcare-ehr-system/tree/4f8bbba4b3208e0922a425b412d8ac3a1180af7b" target="_blank" rel="noopener noreferrer">Reviewed source snapshot <ArrowUpRight size={14}/></a></div>}
    </div></div>
    <section className="next-project"><div className="container"><div><span className="eyebrow">KEEP EXPLORING</span><Link to={`/projects/${next.id}`}><h2>{next.name}</h2><ArrowRight size={38}/></Link><p>{next.category}</p></div><Link className="button secondary" to="/#contact">Discuss a project <ArrowUpRight size={18}/></Link></div></section>
  </main>;
}
