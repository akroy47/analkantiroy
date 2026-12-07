import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { GlassButton } from './vendor/liquid-glass/glass-button';
import { GlassActionButton } from './vendor/liquid-glass/glass-action-button';
import { GlassLayer } from './vendor/liquid-glass/glass-layer';
import { GlassCard } from './vendor/liquid-glass/glass-card';
import { Experience } from './experience';
import { MotionControl } from './motion';

const links = {
  store:'https://forestalpine.gumroad.com/l/calm-home-operating-system',
  linkedin:'https://www.linkedin.com/in/anal-kanti-roy-585a4b2a6/',
  fiverr:'https://pro.fiverr.com/freelancers/analkantiroy?public_mode=true',
  channel:'https://www.youtube.com/@NightShiftBrainYT',
  reels:'https://www.facebook.com/nightshiftbrain/',
};
const projects = [
  {id:'calm-home-studio', name:'Calm Home Studio', type:'Digital product', art:'calm-home-mark.webp', alt:'Calm Home Studio brand mark', theme:'sage', action:'View the kit on Gumroad', summary:'A playbook and workbook for running a household.'},
  {id:'night-shift-brain', name:'Night Shift Brain', type:'Animation', art:'night-shift-key-art.webp', alt:'Every Stage of Sleep cover artwork', theme:'night', action:'Explore the animation', summary:'A film excerpt and two Shorts about sleep.'},
  {id:'resume-writing', name:'The résumé rewrite', type:'Career writing', art:'retail-resume-writing-sample.webp', alt:'Regional retail operations résumé sample', theme:'slate', action:'See the résumé rewrite', summary:'A before-and-after edit for a retail operations résumé.'},
  {id:'jaze', name:'Jaze', type:'Motion design', art:'jaze-poster.webp', alt:'Amber Jaze perfume bottle in warm backlight', theme:'amber', action:'View the perfume film', summary:'A 12-second, self-initiated fragrance film.'},
];
export function asset(name) {
  return globalThis.__akAssets?.[name] ?? './assets/'+name;
}
const external = { target:'_blank', rel:'noopener noreferrer' };
const routeOf = p => '#project-'+p.id;

function LensLink({href, children, tone='clear', size='md'}) {
  const outside = href.startsWith('https://');
  return <GlassButton asChild material={tone} size={size} tempo="default" className={tone==='tinted'?'bg-neutral-900 text-white':''}><a href={href} {...(outside ? external : {})}>{children}</a></GlassButton>;
}
async function requestDownload(file) {
  const source = asset(file);
  const direct = window.location.protocol === 'file:' && !source.startsWith('data:');
  let blobUrl;
  if (!direct) {
    const response = await fetch(source);
    if (!response.ok) throw new Error('This PDF could not be loaded.');
    const blob = await response.blob();
    if ((await blob.slice(0,5).text()) !== '%PDF-') throw new Error('Invalid PDF.');
    blobUrl = URL.createObjectURL(blob);
  }
  const a = document.createElement('a');
  a.href=blobUrl || source;
  a.download=file;
  document.body.append(a);
  try { a.click(); } finally {
    a.remove();
    if(blobUrl) window.setTimeout(()=>URL.revokeObjectURL(blobUrl),60000);
  }
}
function Download({file,children,subject}) {
  return <div className="download-control">
    <GlassActionButton material="tinted" className="bg-neutral-900 text-white" size="lg" icon={<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>} pendingLabel={'Preparing '+subject.toLowerCase()} successLabel={subject+' download started'} errorLabel={'Retry '+subject.toLowerCase()+' download'} resetAfter={3800} onAction={()=>requestDownload(file)}>{children}</GlassActionButton>
    <noscript><a href={asset(file)} download={file}>{children}</a></noscript>
  </div>;
}
function Navigation() {
  return <header className="mast">
    <div className="navbar" data-glass-host="">
      <GlassLayer material="clear" tint={0.12} blur={5} swell={false}/>
      <a className="brand" href="#home" aria-label="A.K. Roy, home"><img className="prism-mark" src={asset('ak-prism.png')} width="38" height="38" alt=""/><span>A.K. Roy</span></a>
      <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#experience">Experience</a><LensLink href="#contact" tone="tinted" size="sm">Get in touch</LensLink></nav>
    </div>
  </header>;
}
function WorkCard({p}) {
  return <article className={'tile '+p.theme}>
    <a className="cover" href={routeOf(p)} aria-label={'Explore '+p.name}><img src={asset(p.art)} alt={p.alt} loading="lazy"/></a>
    <GlassCard className="work-caption rounded-[22px]" material="clear" blur={7} tint={0.19}>
      <p className="eyebrow">{p.type}</p><h3><a href={routeOf(p)}>{p.name}</a></h3>
      <p className="work-summary">{p.summary}</p>
      <a className="work-action" href={p.id==='calm-home-studio'?links.store:routeOf(p)} {...(p.id==='calm-home-studio'?external:{})}>{p.action}<span aria-hidden="true">{p.id==='calm-home-studio'?'↗':'→'}</span></a>
    </GlassCard>
  </article>;
}
function Home() {
  return <>
    <section className="hero" id="home" aria-labelledby="home-title"><div className="hero-media"><img src={asset('folded-glass.jpg')} alt="" width="1672" height="941" fetchPriority="high"/></div>
      <div className="wrap hero-inner"><div className="intro"><p className="location">Kolkata, India</p><h1 id="home-title">Anal Kanti<br/><span>Roy.</span></h1>
      <p className="lead">I work in customer operations in Kolkata. Outside work, I write résumés, make short films and design tools for everyday life.</p><LensLink href="#work" size="lg">Explore my work</LensLink></div></div>
    </section>
    <section className="wrap section" id="work" aria-labelledby="work-title"><h2 id="work-title">Selected work<span>.</span></h2><div className="gallery">{projects.map(p=><WorkCard key={p.id} p={p}/>)}</div></section>
    <Experience action={<Download file="ak-roy-career-profile.pdf" subject="Profile">Download career profile</Download>}/>
  </>;
}
function FilmAction({player, label}) {
  const [played, setPlayed] = useState(false);
  useEffect(() => {
    const video = player.current;
    const record = () => setPlayed(true);
    video?.addEventListener('playing', record);
    return () => video?.removeEventListener('playing', record);
  }, [player]);
  async function play() {
    const video=player.current;
    if (!video) throw new Error('Player unavailable');
    video.currentTime=0;
    const started=video.play();
    video.scrollIntoView({block:'center'});
    video.focus({preventScroll:true});
    await started;
  }
  return <GlassActionButton material="tinted" className="bg-neutral-900 text-white" size="lg" icon={<span aria-hidden="true" className="play-glyph"/>} pendingLabel="Starting playback" successLabel="Playback started" errorLabel="Retry playback" resetAfter={2500} onAction={play}>{played ? label.replace(/^Play /,'Replay ') : label}</GlassActionButton>;
}

function Case({p}) {
  const player=useRef(null);
  const index = projects.indexOf(p);
  const next = projects[(index+1)%projects.length];
  return <article className="wrap case" id={'project-'+p.id}>
    <a href="#work" className="back">Back to selected work</a>
    <header className="case-head"><img src={asset('folded-glass.jpg')} className="case-art" alt=""/><div className="case-intro">
      <p className="eyebrow">{p.type}</p><h1 tabIndex="-1">{p.name}</h1>
      {p.id==='calm-home-studio'?<><p>A 90-day system for sharing household tasks, tracking renewals and planning the week together.</p><LensLink href={links.store} tone="tinted" size="lg">View the kit on Gumroad</LensLink></>:
       p.id==='night-shift-brain'?<><p>Animated films about what your brain does after dark, from familiar bedtime sensations to imagined sleep stories.</p><FilmAction player={player} label="Play the opening excerpt"/></>:
       p.id==='jaze'?<><p>A self-initiated fragrance film. Twelve seconds of amber glass, gold light and a close-up built for a vertical screen.</p><FilmAction player={player} label="Play the Jaze film"/></>:
       <><p>A closer look at the work behind “handled customer complaints.”</p><Download file="retail-resume-writing-sample.pdf" subject="Sample">Download writing sample</Download></>}
    </div></header>
    {p.id==='calm-home-studio'?<><figure className="showcase"><img src={asset('calm-home-banner.webp')} alt="The Calm Home Operating System storefront banner"/></figure>
      <div className="case-detail"><h2>Inside the kit<span>.</span></h2><div className="kit-list">{[
        ['The playbook','A 30-page guide to bills, food planning, maintenance and the weekly reset.'],
        ['The workbook','18 printable sheets for organizing household tasks and information.'],
        ['The command center','An editable Excel workbook for renewals, inventory and the 90-day plan.'],
      ].map(([title,desc])=><div key={title}><h3>{title}</h3><p>{desc}</p></div>)}</div></div></>:
    p.id==='night-shift-brain'?<><figure className="showcase film"><video ref={player} tabIndex="0" controls playsInline preload="none" poster={asset('night-shift-key-art.webp')} aria-label="Opening excerpt from Every Stage of Sleep"><source src={asset('night-shift-excerpt.mp4')} type="video/mp4"/><track default kind="captions" src={asset('night-shift-excerpt.vtt')} srcLang="en" label="English"/></video><figcaption><em>Every Stage of Sleep</em> · Opening excerpt</figcaption></figure>
      <div className="case-detail"><div><h2>From the Shorts<span>.</span></h2><p className="copy">An alarm clock and an inconvenient sneeze each became the starting point for a short film.</p><div className="film-links"><a className="under" href={links.channel} {...external}>Visit the YouTube channel</a><a className="under" href={links.reels} {...external}>Watch Facebook Reels</a></div></div><div className="frames">{[['night-shift-snooze-frame.webp','The snooze alarm'],['night-shift-sneeze-frame.webp','The sneeze']].map(([f,t])=><figure key={f}><img src={asset(f)} alt={'Film still from '+t} loading="lazy"/><figcaption>{t}</figcaption></figure>)}</div></div></>:
      p.id==='jaze'?<div className="jaze-study"><figure className="jaze-screen"><video ref={player} tabIndex="0" controls playsInline preload="none" poster={asset('jaze-poster.webp')} aria-label="Jaze perfume concept film"><source src={asset('jaze-film.mp4')} type="video/mp4"/><track default kind="captions" src={asset('jaze-captions.vtt')} srcLang="en" label="English"/></video></figure><div className="jaze-notes"><p className="eyebrow">Independent concept</p><h2>A bottle in close-up<span>.</span></h2><p>The amber bottle fills the vertical frame. Light along the glass brings the JAZE lettering into view before the final title.</p><dl><div><dt>Format</dt><dd>Vertical film · 9∶16</dd></div><div><dt>Running time</dt><dd>12 seconds</dd></div><div><dt>Built with</dt><dd>Remotion</dd></div></dl></div></div>:
      <><div className="rewrite"><div><p className="eyebrow">Before</p><p>Handled customer complaints and delivery issues.</p></div><div><p className="eyebrow">After</p><p>Investigated delivery delays by checking order status and coordinating with dispatch, then updated customers on revised delivery timelines.</p></div></div>
      <div className="case-detail"><div><h2>Retail operations<span>.</span></h2><p className="copy">This illustrative résumé follows a fictional candidate from store supervision into regional management.</p><a className="under" href={links.fiverr} {...external}>Find me on Fiverr</a></div><figure className="sample"><img src={asset('retail-resume-writing-sample.webp')} alt="Illustrative regional retail operations résumé" loading="lazy"/></figure></div></>}
    <footer className="case-foot"><a href="#work">Back to all projects</a><a href={routeOf(next)}>View {next.name} →</a></footer>
  </article>;
}
function Contact() {
  return <><section className="contact-band" id="contact" aria-labelledby="contact-title"><div className="wrap contact"><div><h2 id="contact-title">Get in touch<span>.</span></h2><p>Operations roles, project enquiries and résumé writing.</p></div>
    <div className="contact-actions"><LensLink href={links.linkedin} tone="tinted" size="lg">View my LinkedIn profile</LensLink><LensLink href={links.fiverr}>Visit my Fiverr profile</LensLink></div></div></section>
    <footer className="wrap footer"><p>© 2026 Anal Kanti Roy</p><nav aria-label="Personal profiles">{[['Facebook','https://www.facebook.com/mr.royaka/'],['Instagram','https://www.instagram.com/roy.ak1/'],['Personal YouTube','https://www.youtube.com/@akroy13']].map(([label,url])=><a key={url} href={url} {...external}>{label}</a>)}</nav><MotionControl/></footer></>;
}
export function Portfolio() {
  const [hash,setHash]=useState('');
  const [mounted,setMounted]=useState(false);
  const p=projects.find(project=>routeOf(project)===hash);
  useEffect(()=>{
    setMounted(true);
    const read=()=>setHash(location.hash);
    read();
    window.addEventListener('hashchange',read);
    return ()=>window.removeEventListener('hashchange',read);
  },[]);
  useLayoutEffect(()=>{
    if (!mounted) return;
    document.title=p?p.name+' — Anal Kanti Roy':'Anal Kanti Roy';
    if (p) {
      window.scrollTo({top:0,behavior:'instant'});
      document.querySelector('.case h1')?.focus({preventScroll:true});
    } else if (hash) {
      const target=document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({block:'start'});
        const heading=target.matches('main')?target:target.querySelector('h1,h2');
        if (heading) { heading.tabIndex=-1; heading.focus({preventScroll:true}); }
      }
    }
  },[hash,mounted,p]);
  return <><a className="skip" href="#main">Skip to content</a><Navigation/><main id="main" tabIndex="-1">{p?<Case p={p} key={p.id}/>:<Home/>}</main><Contact/></>;
}
