import { useState } from 'react';
import { useLanguage } from './hooks/useLanguage';
import { useReveal } from './hooks/useReveal';
import { Arrow } from './components/Arrow';
import { Cursor } from './components/Cursor';
import { ProjectCard } from './components/ProjectCard';
import { ProjectDialog } from './components/ProjectDialog';
import { skills, type Category, type Language } from './data/content';
const asset=(name:string)=>`${import.meta.env.BASE_URL}images/${name}`;
export default function App(){
 const {language,setLanguage,t}=useLanguage();
 const [filter,setFilter]=useState<Category>('all');
 const [selected,setSelected]=useState<string|null>(null);
 useReveal(filter);
 const show=(category:Category)=>filter==='all'||filter===category;
 return <><Cursor/><a className="skip-link" href="#main">{t.skip}</a>
 <header className="site-header"><a className="wordmark" href="#home" aria-label={t.name}>n<span>.</span></a><nav aria-label={t.board}><a href="#board">{t.filters.all}</a><a href="#contact">{t.contact}</a></nav><h2 className="header-title" id="board-title"><a href="#board">{t.board}</a></h2><div className="header-right"><span className="header-location">{t.location}</span><div className="language-switch" role="group" aria-label={t.language}>{(['en','ru','kk'] as Language[]).map(l=><button key={l} lang={l} aria-label={{en:'English',ru:'Русский',kk:'Қазақша'}[l]} aria-pressed={language===l} onClick={()=>setLanguage(l)}>{l==='kk'?'KZ':l.toUpperCase()}</button>)}</div></div></header>
 <main id="main"><section className="hero" id="home" aria-labelledby="hero-title"><img className="hero-photo" src={asset('background.png')} alt="" fetchPriority="high"/><div className="hero-content"><div className="hero-label"><span/>{t.role}</div><p className="hero-name">{t.name}</p><h1 id="hero-title">{t.headline[0]}<br/><span>{t.headline[1]}</span></h1><p className="hero-intro">{t.intro}</p><a className="button button-light" href="#board">{t.explore}<Arrow direction="down-right"/></a></div><div className="hero-bottom"><span>01 / {t.hello}</span><span>{t.location} <Arrow/></span></div></section>
 <section className="board-section" id="board" aria-labelledby="board-title"><div className="section-top" data-reveal><div><span className="eyebrow">02 / {t.filters.all}</span><p>{t.boardIntro}</p></div><span className="section-mark"><Arrow direction="down-left"/></span></div><div className="filters" role="group" aria-label={t.board}>{(Object.keys(t.filters) as Category[]).map(c=><button key={c} aria-pressed={filter===c} onClick={()=>setFilter(c)}>{t.filters[c]}</button>)}</div>
 <div className="board" data-category={filter} aria-live="polite">
 {show('dev')&&<ProjectCard project={t.projects[0]} label={t.project} details={t.details} index={0} onOpen={()=>setSelected('rag')}/>}
 {show('music')&&<article className="pin photo-pin" data-reveal><img src={asset('with-guitar.jpg')} alt={t.guitarAlt} loading="lazy" width="1365" height="2048"/><span className="photo-tag" data-native-cursor>{t.filters.music} <Arrow/></span><div className="photo-caption"><span className="eyebrow">{t.role.split(' ').slice(-1).join(' ')}</span><h3>{t.music}</h3></div></article>}
 {show('about')&&<article className="pin education-pin" data-reveal><span className="eyebrow">{t.education}</span><div className="university">KBTU<span>2024 — 2028</span></div><h3>{t.degree}</h3><p>{t.study}</p><span className="location-note"><Arrow/> {t.location}</span><div className="education-school"><h4>{t.school}</h4><p>{t.schoolText}</p></div></article>}
 {show('dev')&&<ProjectCard project={t.projects[1]} label={t.project} details={t.details} index={1} onOpen={()=>setSelected('hr')}/>}
 {show('music')&&<article className="pin record-pin" data-reveal><div className="record" aria-hidden="true"><span>keipker</span></div><div className="pin-body"><span className="eyebrow">{t.filters.music} / 01</span><h3>{t.track}</h3><p>{t.trackText}</p></div></article>}
 {show('dev')&&<ProjectCard project={t.projects[2]} label={t.project} details={t.details} index={2} onOpen={()=>setSelected('camera')}/>}
 {show('music')&&<article className="pin stage-pin" data-reveal><span className="eyebrow">{t.collab}</span><h3>Kilemger<br/>Yeldar<br/>Didar Tolegen</h3><p>{t.collabText}</p><div className="stage-footer"><strong>{t.live}</strong><span>{t.liveText}</span></div></article>}
 {show('about')&&<article className="pin interests-pin" data-reveal><span className="eyebrow">{t.filters.about}</span><div className="interest-symbol" aria-hidden="true">♪ &amp; ▶</div><h3>{t.interests}</h3><p>{t.interestsText}</p></article>}
 {show('dev')&&<article className="pin skills-pin" data-reveal><span className="eyebrow">{t.skills}</span><div className="skill-list">{skills.map(s=><span key={s}>{s}</span>)}</div></article>}
 {show('about')&&<article className="pin experience-pin" data-reveal><span className="eyebrow">{t.experience}</span><h3>Verigram</h3><p>{t.experienceText}</p><div className="experience-plans"><h4>{t.plans}</h4><p>{t.plansText}</p></div></article>}
 </div></section>
 <section className="contact-section" id="contact" aria-labelledby="contact-title" data-reveal><div><span className="eyebrow">03 / {t.contact}</span><h2 id="contact-title">{t.contactTitle}</h2><p>{t.contactText}</p></div><div className="social-links"><a href="https://t.me/mapyraq" target="_blank" rel="noopener noreferrer">Telegram <span>@mapyraq <Arrow/></span></a><a href="https://www.instagram.com/mapyraq/" target="_blank" rel="noopener noreferrer">Instagram <span>@mapyraq <Arrow/></span></a></div></section></main>
 <footer><div className="footer-line"><a className="wordmark" href="#home" aria-label={t.name}>n.</a><span>© 2026 {t.name}</span><span>{t.footer}</span><a href="#home" aria-label={t.name}><Arrow direction="up"/></a></div><p className="privacy">{t.privacy}</p></footer>
 <ProjectDialog project={t.projects.find(p=>p.id===selected)??null} close={()=>setSelected(null)} label={t.close}/></>;
}
