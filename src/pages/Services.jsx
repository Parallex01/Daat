import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, ChevronDown, ChevronUp, ClipboardList, Clock3, Info, ShieldCheck, Sparkles } from 'lucide-react'
import PageIntro from '../components/PageIntro'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { services, symptomOptions } from '../data/clinicData'

const followUps = [
  { id:'duration', label:'How long has this been happening?', options:['Started today','A few days','A few weeks','A few months or longer','Not sure'] },
  { id:'severity', label:'How would you describe it?', options:['Mild','Moderate','Severe','It comes and goes','Not applicable'] },
  { id:'trigger', label:'When do you notice it most?', options:['While eating or drinking','While brushing','At night or while resting','All the time','Not applicable / not sure'] }
]

export default function Services(){
  const [selected,setSelected] = useState([])
  const [answers,setAnswers] = useState({duration:'',severity:'',trigger:''})
  const [showResults,setShowResults] = useState(false)
  const [expanded,setExpanded] = useState('')
  const [tab,setTab] = useState('journey')
  const recommendations = useMemo(()=>services.filter(s=>selected.some(id=>s.symptoms.includes(id))),[selected])
  const toggleSymptom = id => { setSelected(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]); setShowResults(false) }
  const openDetails = id => { setExpanded(old=>old===id?'':id); setTab('journey') }

  return <>
    <PageIntro eyebrow="Dental care, made easier to understand" title={<>Start with what<br/><em>you are feeling.</em></>} copy="You do not need to know the name of a dental treatment. Tell us what is bothering you, or browse the care options below. A dentist will assess your needs before recommending treatment." image="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=85"/>

    <section className="section-pad soft-section symptom-section" id="find-care">
      <div className="wrap">
        <SectionHeading eyebrow="01 / Find the right starting point" title="What brings you to DAAT?" copy="Choose the concerns that sound familiar. This guide helps you find a relevant consultation — it does not diagnose a condition or confirm a treatment."/>
        <div className="symptom-shell">
          <div className="symptom-grid">
            {symptomOptions.map(item=><button type="button" key={item.id} className={`symptom-option ${selected.includes(item.id)?'symptom-selected':''}`} onClick={()=>toggleSymptom(item.id)} aria-pressed={selected.includes(item.id)}>
              <span className="symptom-check">{selected.includes(item.id)?<Check size={16}/>:<span/>}</span><b>{item.label}</b><small>{item.help}</small>
            </button>)}
          </div>
          <div className="symptom-followup">
            <div><span className="eyebrow">A little more context</span><h3>Help us understand your concern.</h3><p>These optional questions can help you prepare for a conversation with the dentist.</p></div>
            <div className="followup-fields">{followUps.map(q=><label key={q.id} className="followup-field"><span>{q.label}</span><select value={answers[q.id]} onChange={e=>setAnswers(a=>({...a,[q.id]:e.target.value}))}><option value="">Choose an answer</option>{q.options.map(v=><option key={v}>{v}</option>)}</select></label>)}</div>
            <button className="button button-navy" disabled={!selected.length} onClick={()=>setShowResults(true)}>Show suggested care <ArrowUpRight size={16}/></button>
          </div>
        </div>
        <div className="symptom-safety"><Info size={18}/><p><b>Need urgent help?</b> If you have difficulty breathing or swallowing, rapidly increasing facial or neck swelling, or swelling with feeling very unwell, seek emergency medical care now. Severe dental pain, facial swelling, fever or a dental injury needs prompt professional assessment.</p></div>
        {showResults&&<div className="recommendation-panel" aria-live="polite"><div className="recommendation-heading"><div><span className="eyebrow">Your starting points</span><h3>Care areas to discuss with a dentist</h3><p>These are possible consultation areas based on your selections, not a diagnosis or treatment recommendation.</p></div><button className="text-button" onClick={()=>{setSelected([]);setAnswers({duration:'',severity:'',trigger:''});setShowResults(false)}}>Start again</button></div>
          {recommendations.length?<div className="recommendation-list">{recommendations.map(s=><div className="recommendation-item" key={s.id}><div><b>{s.title}</b><p>{s.short}</p></div><button onClick={()=>{setExpanded(s.id);setShowResults(false);document.getElementById(`service-${s.id}`)?.scrollIntoView({behavior:'smooth',block:'center'})}}>Explore <ArrowUpRight size={15}/></button></div>)}</div>:<p>Please contact the clinic for guidance about your concern.</p>}
          <p className="recommendation-note">Your answers are used only in this page interaction. They are not saved or sent to the clinic.</p>
        </div>}
      </div>
    </section>

    <section className="section-pad service-directory" id="treatments"><div className="wrap">
      <SectionHeading eyebrow="02 / Browse all treatments" title="Explore our core dental services." copy="Start with a service that interests you. Each guide explains common treatment options, what a visit may involve and how to care for your smile afterwards."/>
      <div className="service-detail-list">{services.map((s,i)=><Reveal key={s.id} delay={i*45}><article className={`service-detail-card ${expanded===s.id?'service-detail-open':''}`} id={`service-${s.id}`}>
        <div className="service-detail-top"><div className="service-detail-image"><img src={s.image} alt={s.title} loading="lazy" onError={e=>{e.currentTarget.onerror=null;e.currentTarget.src='/images/services/realistic-dental-arch.png'}}/></div><div className="service-detail-summary"><span className="eyebrow">{s.category} · 0{i+1}</span><h3>{s.title}</h3><p>{s.short}</p><div className="service-meta"><span><Clock3 size={15}/>{s.duration}</span><span><ShieldCheck size={15}/>Dentist assessment first</span></div><div className="service-detail-actions"><button className="button button-navy" onClick={()=>openDetails(s.id)}>{expanded===s.id?'Close treatment guide':'Explore treatment guide'} {expanded===s.id?<ChevronUp size={16}/>:<ChevronDown size={16}/>}</button><Link className="text-link" to={`/book-appointment?service=${encodeURIComponent(s.title)}`}>Appointment enquiry <ArrowUpRight size={15}/></Link></div></div></div>
        {expanded===s.id&&<div className="service-expanded"><p className="service-description">{s.detail}</p><div className="service-tabs" role="tablist" aria-label={`${s.title} information`}><button className={tab==='treatments'?'tab-active':''} onClick={()=>setTab('treatments')}>Treatment options</button><button className={tab==='journey'?'tab-active':''} onClick={()=>setTab('journey')}>Your care journey</button><button className={tab==='aftercare'?'tab-active':''} onClick={()=>setTab('aftercare')}>Aftercare</button></div>
          {tab==='treatments'&&<div className="service-content-grid"><div><h4>Common options within this service</h4><ul>{s.treatments.map(t=><li key={t}>{t}</li>)}</ul></div><div className="service-side-note"><Info size={17}/><p>Not every option is suitable for every patient. The dentist will confirm which procedures are offered by the clinic and appropriate for your needs.</p></div></div>}
          {tab==='journey'&&<div className="journey-content"><div><h4>What the process may look like</h4><ol className="journey-steps">{s.journey.map((v,j)=><li key={v}><span>{String(j+1).padStart(2,'0')}</span><p>{v}</p></li>)}</ol></div><div className="service-side-note frequency-note"><Clock3 size={17}/><div><b>How often / how many visits?</b><p>{s.frequency}</p></div></div></div>}
          {tab==='aftercare'&&<div className="service-content-grid"><div><h4>Helpful next steps</h4><ul>{s.aftercare.map(v=><li key={v}>{v}</li>)}</ul></div><div className="service-side-note"><ClipboardList size={17}/><p>These are general pointers, not a substitute for your personalised instructions. Always follow the treating dentist’s advice.</p></div></div>}
        </div>}
      </article></Reveal>)}</div>
    </div></section>

    <section className="section-pad soft-section"><div className="wrap"><div className="care-note"><div className="care-note-icon"><Sparkles size={25}/></div><div><span className="eyebrow">A note about your care</span><h2>Your dentist guides the treatment plan.</h2><p>Website information is for education and preparation. The exact diagnosis, treatment options, number of visits, appointment frequency and precautions depend on an in-person assessment. Advanced or specialist procedures may need referral to an appropriately qualified clinician.</p></div></div></div></section>
    <section className="mini-cta"><div className="wrap mini-cta-inner"><div><h2>Not sure where to begin?</h2><p>Tell us what you are experiencing and start with a consultation.</p></div><Link className="button button-navy" to="/book-appointment">Make an appointment enquiry <ArrowUpRight size={16}/></Link></div></section>
  </>
}
