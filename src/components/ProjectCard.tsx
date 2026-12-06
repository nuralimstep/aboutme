import { Arrow } from './Arrow';
import type { Project } from '../data/content';
export function ProjectCard({project,label,details,onOpen,index}:{project:Project;label:string;details:string;onOpen:()=>void;index:number}){
 return <article className={`pin project-pin project-${project.id}`} data-reveal>
 <div className="project-art" aria-hidden="true">{project.id==='rag'?<div className="message-art"><Arrow/><div/><div/><div/></div>:project.id==='hr'?<div className="document-art"><i/><b/><b/><b/><span>✓</span></div>:<div className="camera-art"><div/><span/></div>}<span className="art-number">0{index+1}</span></div>
 <div className="pin-body"><span className="eyebrow">{label}</span><h3>{project.name}</h3><p>{project.description}</p><div className="tags">{project.stack.slice(0,3).map(s=><span key={s}>{s}</span>)}</div><button className="text-button" onClick={onOpen}>{details}<Arrow/></button></div>
 </article>;
}
