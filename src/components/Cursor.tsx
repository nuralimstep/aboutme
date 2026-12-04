import { useEffect, useRef } from 'react';
export function Cursor(){
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{
 const media=window.matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)');
 const move=(event:PointerEvent)=>{if(!ref.current||!media.matches)return;ref.current.style.transform=`translate3d(${event.clientX}px, ${event.clientY}px, 0)`;ref.current.dataset.visible='true';document.documentElement.classList.add('custom-cursor');};
 const hide=()=>{if(ref.current)ref.current.dataset.visible='false';document.documentElement.classList.remove('custom-cursor');};
 window.addEventListener('pointermove',move);document.addEventListener('pointerleave',hide);window.addEventListener('blur',hide);media.addEventListener('change',hide);
 return()=>{window.removeEventListener('pointermove',move);document.removeEventListener('pointerleave',hide);window.removeEventListener('blur',hide);media.removeEventListener('change',hide);hide();};
 },[]);
 return <div ref={ref} className="cursor" aria-hidden="true"><span/></div>;
}
