import { useEffect } from 'react';
export function useReveal(dependency: string) {
 useEffect(()=>{
 const media=window.matchMedia('(prefers-reduced-motion: reduce)');
 if(media.matches || !('IntersectionObserver' in window)) return;
 const items=document.querySelectorAll<HTMLElement>('[data-reveal]');
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle('visible',entry.isIntersecting)),{threshold:0.08});
 items.forEach(item=>{item.classList.add('reveal-ready');observer.observe(item);});
 const reset=()=>items.forEach(item=>item.classList.remove('reveal-ready'));
 media.addEventListener('change',reset);
 return ()=>{observer.disconnect();reset();media.removeEventListener('change',reset);};
 },[dependency]);
}
