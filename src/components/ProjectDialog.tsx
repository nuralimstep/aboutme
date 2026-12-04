import { useEffect, useRef } from 'react';
import type { Project } from '../data/content';
export function ProjectDialog({project,close,label}:{project:Project|null;close:()=>void;label:string}){
 const ref=useRef<HTMLDialogElement>(null);
 useEffect(()=>{if(!project)return;const previous=document.activeElement as HTMLElement;ref.current?.showModal();const old=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{ref.current?.close();document.body.style.overflow=old;previous?.focus();};},[project?.id]);
 return <dialog ref={ref} className="project-dialog" aria-labelledby="project-title" onCancel={close} onClick={e=>{if(e.target===ref.current){const box=ref.current.getBoundingClientRect();if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)close();}}}>
 {project&&<><button className="dialog-close" onClick={close} aria-label={label}>×</button><span className="eyebrow">{project.stack[0]} / {project.stack[1]}</span><h2 id="project-title">{project.name}</h2><p>{project.detail}</p><div className="tags">{project.stack.map(s=><span key={s}>{s}</span>)}</div></>}
 </dialog>;
}
