import { useEffect, useRef, useState } from 'react'
import { ChevronDown, ChevronLeft, ChevronRight, Apple, Droplets, Sparkles } from 'lucide-react'
import PageIntro from '../components/PageIntro'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { faqs } from '../data/clinicData'
const tips=[['Brush gently, twice a day','Use fluoride toothpaste and a soft-bristled brush. Take your time and reach every surface.'],['Make room for flossing','Daily cleaning between teeth helps remove plaque from areas a toothbrush cannot easily reach.'],['Sip water regularly','Water helps rinse the mouth and is a better everyday choice than sugary drinks.'],['Keep up with check-ups','A dental professional can suggest a visit schedule based on your needs.']]

const habitItems=[['01','Brush daily','Brush twice a day for around two minutes with fluoride toothpaste.'],['02','Clean your tongue','Gently clean your tongue as part of your daily oral-hygiene routine.'],['03','Floss between teeth','Clean between your teeth daily with floss or a suitable interdental cleaner.'],['04','Check in regularly','Ask your dental professional how often you should schedule check-ups.']]
function HabitTimeline(){
 const root=useRef(null)
 const [progress,setProgress]=useState(0)
 useEffect(()=>{
  const node=root.current
  if(!node)return
  let raf=0
  const update=()=>{
   cancelAnimationFrame(raf)
   raf=requestAnimationFrame(()=>{
    const rect=node.getBoundingClientRect()
    const documentTop=rect.top+window.scrollY
    const startScroll=documentTop-window.innerHeight*.72
    const endScroll=documentTop+node.offsetHeight-window.innerHeight*.72
    const travel=Math.max(1,endScroll-startScroll)
    const value=(window.scrollY-startScroll)/travel
    setProgress(Math.max(0,Math.min(1,value)))
   })
  }
  update(); window.addEventListener('scroll',update,{passive:true}); window.addEventListener('resize',update)
  return()=>{cancelAnimationFrame(raf);window.removeEventListener('scroll',update);window.removeEventListener('resize',update)}
 },[])
 return <div className="habit-timeline" ref={root} style={{'--habit-progress':`${progress*100}%`}}>
  <div className="habit-line"><span/></div>
  <div className="habit-steps">{habitItems.map(([number,title,copy],index)=>{
   const active=progress>=index/3
   return <article className={`habit-step ${active?'is-active':''}`} key={number}>
    <div className="habit-number">{number}</div><div className="habit-copy"><h3>{title}</h3><p>{copy}</p></div>
   </article>
  })}</div>
 </div>
}
export default function PatientCorner(){
 const [open,setOpen]=useState(0),[tip,setTip]=useState(0)
 return <><PageIntro eyebrow="The patient corner" title={<>A little knowledge<br/><em>goes a long way.</em></>} copy="Simple, practical information to help you build healthy routines, feel prepared and ask the right questions at your next dental visit." image="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=85"/>
 <section className="section-pad soft-section"><div className="wrap tips-layout"><div><span className="eyebrow">A gentle reminder</span><h2>One small tip<br/><em>at a time.</em></h2><p>Rotate through a few everyday oral-health reminders.</p><div className="tip-carousel"><span>TIP 0{tip+1} / 0{tips.length}</span><h3>{tips[tip][0]}</h3><p>{tips[tip][1]}</p><div className="tip-controls"><button onClick={()=>setTip((tip+tips.length-1)%tips.length)} aria-label="Previous tip"><ChevronLeft/></button><button onClick={()=>setTip((tip+1)%tips.length)} aria-label="Next tip"><ChevronRight/></button></div></div></div><div className="tips-visual"><img src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1100&q=85" alt="Dental hygiene tools"/><span className="visual-note"><Sparkles/> Everyday care, made simple</span></div></div></section>
 <section className="section-pad"><div className="wrap"><SectionHeading eyebrow="Everyday dental care" title="Four habits worth keeping."/><HabitTimeline/></div></section>
 <section className="food-section section-pad soft-section"><div className="wrap food-grid"><Reveal><span className="eyebrow">Food & oral health</span><h2>What you eat<br/><em>plays a part.</em></h2><p className="lead">Frequent sugary snacks and drinks can increase the risk of tooth decay. Everyday choices can support a balanced routine.</p><div className="food-points"><p><Apple/> Choose a variety of nourishing foods, including vegetables and crunchy fruit.</p><p><Droplets/> Make water your regular drink and keep sugary drinks occasional.</p></div></Reveal><Reveal delay={100}><div className="food-photo"><img src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1100&q=85" alt="Fresh fruit and healthy foods"/><span>Good habits add up.</span></div></Reveal></div></section>
 <section className="section-pad"><div className="wrap faq-layout"><div><span className="eyebrow">Common questions</span><h2>Good questions<br/><em>are always welcome.</em></h2><p>Some helpful starting points. For personal advice, speak with a qualified dental professional.</p></div><div className="faq-list">{faqs.map(([q,a],i)=><div className={`faq-item ${open===i?'faq-open':''}`} key={q}><button onClick={()=>setOpen(open===i?-1:i)}><span>{q}</span><ChevronDown/></button>{open===i&&<p>{a}</p>}</div>)}</div></div></section>
 <section className="mini-cta"><div className="wrap mini-cta-inner"><h2>Getting ready for your first dental visit?</h2><p>Make a note of your questions, bring any relevant history and let the team know what would help you feel comfortable.</p></div></section>
 </>}
