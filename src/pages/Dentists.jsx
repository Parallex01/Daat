import { useState } from 'react'
import PageIntro from '../components/PageIntro'
import Reveal from '../components/Reveal'
import { doctors } from '../data/clinicData'
import { ArrowUpRight, Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
export default function Dentists(){
 const [active,setActive]=useState(null)
 return <><PageIntro eyebrow="The people behind the care" title={<>Meet the minds<br/><em>behind the smiles.</em></>} copy="A husband-and-wife team with a shared vision for thoughtful, patient-centred dentistry." image="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=1200&q=85"/>
 <section className="section-pad dentist-section"><div className="wrap"><Reveal><div className="dentist-intro"><span className="eyebrow">Meet our co-founders</span><h2>Two doctors, one<br/><em>shared philosophy.</em></h2><p>Hover over either portrait, or tap on mobile, to get to know each doctor.</p></div></Reveal>
 <div className={`doctor-stage ${active!==null?'has-active':''} ${active===0?'active-left':active===1?'active-right':''}`} onMouseLeave={()=>setActive(null)}>
 {doctors.map((d,i)=><article key={d.name} className={`doctor-panel ${active===i?'selected':''}`} onMouseEnter={()=>setActive(i)} onFocus={()=>setActive(i)} onClick={()=>setActive(active===i?null:i)} tabIndex="0" role="button" aria-label={`View profile of ${d.name}`}>
 <img src={d.image} alt={d.name}/><div className="doctor-gradient"/><div className="doctor-basic"><span>0{i+1} / DAAT TEAM</span><h3>{d.name}</h3><p>{d.role}</p></div><div className="doctor-details"><span className="eyebrow light">Meet your dentist</span><h2>{d.name}</h2><p>{d.intro}</p><div className="doctor-meta"><span><b>Qualifications</b>{d.qualification}</span><span><b>Experience</b>{d.experience}</span></div><p className="doctor-philosophy"><Heart size={16}/> “{d.philosophy}”</p><small>Sample profile and credentials for demonstration purposes.</small></div></article>)}
 </div><p className="demo-note">Doctor names, biographies and credentials are fictional sample content for this website template.</p></div></section>
 <section className="navy-section section-pad"><div className="wrap center-copy"><span className="eyebrow light">Care begins with a conversation</span><h2>Not sure where to start?</h2><p>Choose a dentist or select “No Preference” in the demo appointment journey.</p><Link className="button button-light" to="/book-appointment">Explore booking <ArrowUpRight size={16}/></Link></div></section>
 </>}
