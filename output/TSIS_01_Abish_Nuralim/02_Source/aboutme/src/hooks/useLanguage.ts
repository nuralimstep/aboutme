import { useEffect, useState } from 'react';
import { content, type Language } from '../data/content';
export function useLanguage() {
 const [language,setLanguage] = useState<Language>(() => { try { const saved=localStorage.getItem('portfolio-language'); return saved==='ru'||saved==='kk'?saved:'en'; } catch { return 'en'; } });
 useEffect(()=>{ document.documentElement.lang=language; document.title=`${content[language].name} — ${content[language].role}`; document.querySelector('meta[name="description"]')?.setAttribute('content',content[language].meta); try { localStorage.setItem('portfolio-language',language); } catch { /* Language still works with storage blocked. */ } },[language]);
 return {language,setLanguage,t:content[language]};
}
