import { useState } from 'react';
import { ArrowRight, ArrowUpRight, BrainCircuit, Braces, Database, Monitor, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { researchStages } from '../data/development';

const icons = { data: Database, services: Braces, research: BrainCircuit, interface: Monitor };

export default function DigitalHealth() {
  const [selected, setSelected] = useState(0);
  const current = researchStages[selected];
  return <section id="research" className="section research-section" aria-labelledby="research-title"><div className="container">
    <div className="section-heading heading-inline"><div><span className="eyebrow">05 / AI & DIGITAL HEALTH</span><h2 id="research-title">Where healthcare<br/>meets intelligent software<span>.</span></h2></div><p>Research grounded in real workflows.<br/>Designed to support human decisions.</p></div>
    <div className="research-intro"><p>My HICT background connects electronic health records, healthcare data privacy, and intelligent information systems. In GovCare, I’m exploring CKD clinical decision support, explainable AI, and FHIR R4 interoperability.</p><Link to="/projects/govcare/#research" className="text-link">Explore the research scope <ArrowUpRight size={17}/></Link></div>
    <div className="research-diagram"><div className="diagram-heading"><span className="eyebrow">CONCEPTUAL END-TO-END ARCHITECTURE</span><span>Select a stage to explore</span></div>
      <div className="research-stages" role="group" aria-label="Explore healthcare architecture">{researchStages.map((stage, index) => {
        const Icon = icons[stage.icon];
        return <div className="research-stage-wrap" key={stage.id}><button type="button" onClick={() => setSelected(index)} aria-pressed={selected === index} aria-controls="research-detail" className={`research-stage ${index > 1 ? 'research-concept' : ''}`}><Icon size={26}/><strong>{stage.title}</strong><span>{stage.subtitle}</span><small>{stage.status}</small></button>{index < researchStages.length - 1 && <ArrowRight size={19} className="flow-arrow" aria-hidden="true"/>}</div>;
      })}</div>
      <div className="research-detail" id="research-detail" role="region" aria-live="polite" aria-atomic="true" aria-label="Selected architecture stage"><span className="eyebrow">{current.status}</span><h3>{current.title}</h3><p>{current.detail}</p></div>
      <div className="research-boundary"><ShieldCheck size={19}/><p>Operational software and AI research have different maturity levels. The complete flow above is conceptual. CKD support and FHIR mapping remain in research and development; clinical validation is not claimed.</p></div>
    </div>
  </div></section>;
}
