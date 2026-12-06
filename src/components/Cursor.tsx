import { useEffect, useRef } from 'react';

export function Cursor() {
 const ref = useRef<HTMLDivElement>(null);

 useEffect(() => {
  const media = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
  const hide = () => {
   if (ref.current) ref.current.dataset.visible = 'false';
   document.documentElement.classList.remove('custom-cursor');
  };

  const move = (event: PointerEvent) => {
   const pointer = ref.current;
   const target = event.target;
   const nativeCursor = target instanceof Element && target.closest('[data-native-cursor], dialog');
   if (!pointer || !media.matches || event.pointerType === 'touch' || nativeCursor) {
    hide();
    return;
   }

   pointer.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
   pointer.dataset.visible = 'true';
   document.documentElement.classList.add('custom-cursor');
  };

  window.addEventListener('pointermove', move);
  document.addEventListener('pointerleave', hide);
  window.addEventListener('blur', hide);
  media.addEventListener('change', hide);
  return () => {
   window.removeEventListener('pointermove', move);
   document.removeEventListener('pointerleave', hide);
   window.removeEventListener('blur', hide);
   media.removeEventListener('change', hide);
   hide();
  };
 }, []);

 return <div ref={ref} className="cursor" aria-hidden="true"><span /></div>;
}
