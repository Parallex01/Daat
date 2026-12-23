import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Info, Sparkles } from 'lucide-react'
import PageIntro from '../components/PageIntro'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import ServiceCard from '../components/ServiceCard'
import { services } from '../data/clinicData'
const areas=[{id:'whole',label:'Whole smile',x:50,y:54},{id:'front',label:'Front teeth',x:50,y:39},{id:'tooth',label:'Individual tooth',x:68,y:54},{id:'gums',label:'Gum line',x:50,y:68},{id:'root',label:'Roots & support',x:50,y:82}]
export default function Services(){
 const [area,setArea]=useState('whole')
 const selected=services.filter(s=>s.area===area || area==='whole')
 const active=areas.find(a=>a.id===area)
 return <><PageIntro eyebrow="Explore our services" title={<>Care for every<br/><em>kind of smile.</em></>} copy="Explore common dental service categories at your own pace. If you are unsure what you need, that is completely okay — a dental professional can guide you." image="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=85"/>
 <section className="explorer-section section-pad soft-section"><div className="wrap"><SectionHeading eyebrow="Interactive dental explorer" title="Curious about a part of your smile?" copy="Select an area of the illustration to explore related service categories. This is an educational guide, not a diagnostic tool."/><div className="explorer-layout"><div className="mouth-card"><div className="mouth-top"><span>DAAT / SMILE GUIDE</span><span><Sparkles size={15}/> Explore</span></div><div className="jaw-visual">
 <img src="/images/services/realistic-dental-arch.png" alt="Realistic 3D educational model of upper and lower teeth and gums"/>
 {areas.map(a=><button key={a.id} type="button" className={`jaw-hotspot jaw-hotspot-${a.id} ${area===a.id?'is-selected':''}`} onClick={()=>setArea(a.id)} aria-label={`Explore ${a.label}`} title={a.label}><span>+</span></button>)}
 </div><div className="area-buttons">{areas.map(a=><button key={a.id} className={area===a.id?'area-active':''} onClick={()=>setArea(a.id)}>{a.label}</button>)}</div></div><div className="explorer-info"><span className="eyebrow">Selected area</span><h3>{active?.label}</h3><p>Different areas of the mouth may be associated with different types of care. Only a qualified dental professional can assess your individual needs.</p><div className="related-services"><b>Related service categories</b>{selected.map(s=><Link key={s.id} to={`/book-appointment?service=${encodeURIComponent(s.title)}`}>{s.title}<ArrowUpRight size={15}/></Link>)}</div><div className="info-callout"><Info size={18}/><span>For learning and exploration only. This illustration cannot identify a dental condition or recommend treatment.</span></div></div></div></div></section>
 <section className="section-pad"><div className="wrap"><SectionHeading eyebrow="The service directory" title="Explore the ways we can help." copy="Browse the sample services below. Each service has its own image and overview; suitability should always be discussed with a dental professional."/><div className="service-grid">{services.map((s,i)=><div id={s.id} key={s.id}><ServiceCard service={s} index={i}/></div>)}</div></div></section>
 <section className="mini-cta"><div className="wrap mini-cta-inner"><h2>Not sure which service is right for you?</h2><Link className="button button-navy" to="/book-appointment">Ask for guidance <ArrowUpRight size={16}/></Link></div></section>
 </>}
