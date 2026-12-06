import { ArrowUpRight, Award, CheckCircle2, Cloud, GraduationCap, Users } from 'lucide-react';
import { certifications, courses, leadership, learningAreas } from '../data/development';
import { education } from '../data/profile';

export function CurrentlyLearning() {
  return <section id="learning" className="section learning-section" aria-labelledby="learning-title">
    <div className="container">
      <div className="section-heading heading-inline">
        <div><span className="eyebrow">04 / CONTINUOUS DEVELOPMENT</span><h2 id="learning-title">Always a student.<br/><em>Building what’s next.</em></h2></div>
        <p>Expanding my cloud and AI foundations,<br/>one practical step at a time.</p>
      </div>
      <div className="learning-grid">{courses.map(course => <article className="course-card" key={course.id}>
        <div className="course-top"><span className={`provider-wordmark ${course.icon}`}><Cloud size={21}/>{course.provider}</span><span className={`status-pill ${course.status === 'Completed' ? 'complete' : ''}`}><i/>{course.status}</span></div>
        <span className="course-platform">{course.platform} · Professional development</span>
        <h3>{course.title}</h3>
        <div className="tags">{course.focus.map(topic => <span key={topic}>{topic}</span>)}</div>
        {course.progress !== undefined && <label className="course-progress">Course progress · {course.progress}%<progress max={100} value={course.progress}/></label>}
        {course.credential && <a className="text-link" href={course.credential} target="_blank" rel="noopener noreferrer">View credential <ArrowUpRight size={15}/></a>}
      </article>)}</div>
      <div className="learning-path"><span className="eyebrow">ALSO EXPLORING</span><ul>{learningAreas.map(area => <li key={area}>{area}</li>)}</ul></div>
    </div>
  </section>;
}

export function Journey() {
  return <section id="journey" className="section journey-section" aria-labelledby="journey-title">
    <div className="container">
      <div className="section-heading heading-inline"><div><span className="eyebrow">06 / EDUCATION & LEADERSHIP</span><h2 id="journey-title">A foundation in health.<br/>A future in technology<span>.</span></h2></div><p>Learning to build software.<br/>Learning to work with people.</p></div>
      <div className="journey-bento">
        <article className="education-card"><div className="education-top"><GraduationCap size={29}/><span>{education.period}</span></div><span className="eyebrow">EDUCATION TIMELINE</span><h3>{education.title}</h3><p>{education.institution}</p><div className="education-timeline"><span>2023 · Started</span><span>2027 · Expected</span></div><span className="education-status">{education.status}</span><div className="language-note"><span>LANGUAGES</span><strong>Sinhala <i/> English</strong></div></article>
        <div className="leadership-panel"><div className="panel-heading"><Users size={22}/><h3>Leadership & volunteering</h3></div>{leadership.map(role => <article className="leadership-role" key={role.title}><span className="timeline-dot"/><h4>{role.title}</h4><span>{role.organization}</span><p>{role.description}</p><div className="tags">{role.skills.map(skill => <span key={skill}>{skill}</span>)}</div></article>)}</div>
      </div>
      <div id="certifications" className="cert-gallery-heading"><div><span className="eyebrow">COMPLETED CERTIFICATIONS</span><h3>Knowledge beyond the code.</h3></div><span><Award size={17}/>{certifications.length} completed courses</span></div>
      <div className="certificate-gallery">{certifications.map(cert => <article className="certificate-card" key={cert.title}>
        <div className="certificate-top">{cert.logo ? <img src={cert.logo} alt={`${cert.provider} logo`} width={40} height={40} loading="lazy"/> : <Award size={25} aria-hidden="true"/>}<span>{cert.year}</span></div>
        <p className="certificate-provider">{cert.provider}{cert.platform && <span> / {cert.platform}</span>}</p><h4>{cert.title}</h4>
        <div className="certificate-bottom"><span><CheckCircle2 size={14}/>Completed</span>{cert.credential && <a href={cert.credential} target="_blank" rel="noopener noreferrer">Verify credential <ArrowUpRight size={14}/></a>}</div>
      </article>)}</div>
    </div>
  </section>;
}
