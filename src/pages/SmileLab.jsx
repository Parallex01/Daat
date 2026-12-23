import { useMemo, useRef, useState } from 'react'
import PageIntro from '../components/PageIntro'
import Reveal from '../components/Reveal'
import { Sparkles, RotateCcw, CheckCircle2, Waves, Droplets } from 'lucide-react'

function ToothbrushIcon({size=20}) { return <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M10 35L31 14" stroke="currentColor" strokeWidth="5" strokeLinecap="round"/><path d="M27 9L34 16L39 11L32 4Z" fill="currentColor"/><path d="M30 13L35 18M33 10L38 15M36 7L41 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><path d="M7 38L10 35" stroke="currentColor" strokeWidth="5" strokeLinecap="round"/></svg> }
const stages = [
  { id: 'brush', name: 'Brush away the marks', Icon: ToothbrushIcon, instruction: 'Pick up the toothbrush, then press and move it across the tooth to clear the playful surface marks.' },
  { id: 'floss', name: 'Clean between teeth', Icon: Waves, instruction: 'Choose the floss tool and move it gently from side to side through the highlighted spaces.' },
  { id: 'rinse', name: 'Finish with a rinse', Icon: Droplets, instruction: 'Use the rinse tool to finish the activity and reveal your tooth’s joyful smile.' },
]
const toothArtwork = ['/images/smile-lab/tooth-sad.png','/images/smile-lab/tooth-cleaning.png','/images/smile-lab/tooth-happy.png','/images/smile-lab/tooth-joyful.png']

export default function SmileLab() {
  const [stage, setStage] = useState(0)
  const [progress, setProgress] = useState([0, 0, 0])
  const [toolVisible, setToolVisible] = useState(false)
  const [brushPosition, setBrushPosition] = useState({ x: 50, y: 45 })
  const [dragging, setDragging] = useState(false)
  const stageRef = useRef(null)
  const complete = progress.every(value => value >= 1)
  const total = Math.round(progress.reduce((sum, value) => sum + value, 0) / 3 * 100)
  const faceIndex = complete ? 3 : total >= 62 ? 2 : total >= 25 ? 1 : 0
  const current = stages[stage]
  const marks = useMemo(() => [
    { left: '35%', top: '45%', size: 25 }, { left: '56%', top: '53%', size: 19 }, { left: '47%', top: '36%', size: 15 },
  ], [])

  const moveTool = event => {
    if (!toolVisible || !dragging || complete) return
    const rect = stageRef.current.getBoundingClientRect()
    const x = Math.max(0, Math.min(100, (event.clientX - rect.left) / rect.width * 100))
    const y = Math.max(0, Math.min(100, (event.clientY - rect.top) / rect.height * 100))
    setBrushPosition({ x, y })
    const overTooth = x > 25 && x < 76 && y > 23 && y < 78
    if (overTooth) setProgress(previous => previous.map((value, index) => index === stage ? Math.min(1, value + (stage === 0 ? 0.012 : 0.018)) : value))
  }
  const reset = () => { setStage(0); setProgress([0, 0, 0]); setToolVisible(false); setDragging(false); setBrushPosition({ x: 50, y: 45 }) }
  const nextStage = () => { if (progress[stage] >= 1 && stage < 2) { setStage(value => value + 1); setToolVisible(false); setDragging(false) } }
  const beginStage = () => { setToolVisible(true); setDragging(true) }

  return <>
    <PageIntro eyebrow="A playful learning space" title={<>Welcome to<br/><em>Smile Lab.</em></>} copy="Pick up the tools, move them across the scene and help a little tooth work through its smile-care journey." image="/images/smile-lab/superhero-tooth.webp" imageClassName="smile-hero-frame"/>
    <section className="section-pad soft-section"><div className="wrap">
      <div className="game-heading"><div><span className="eyebrow">Interactive activity / 01</span><h2>Help the little tooth<br/><em>find its happy place.</em></h2><p className="smile-intro-copy">Click a tool to reveal it, then move it across the tooth. Watch the tooth’s face change as you move through each step.</p></div><div className="progress-box"><span>SMILE JOURNEY</span><b>{total}% complete</b><div className="progress-track"><i style={{ width: `${total}%` }}/></div></div></div>
      <div className="smile-game-layout">
        <div className={`smile-playground expression-${faceIndex}`} ref={stageRef} onPointerDown={event => { if (toolVisible && !complete) { setDragging(true); try { event.currentTarget.setPointerCapture(event.pointerId) } catch {} } }} onPointerMove={moveTool} onPointerUp={() => setDragging(false)} onPointerCancel={() => setDragging(false)}>
          <div className="playground-label"><span>DAAT / LITTLE SMILE STUDIO</span><span>{complete ? 'Journey complete' : `Step 0${stage + 1} / 03`}</span></div>
          <div className="sparkle-field"><i>✦</i><i>✧</i><i>·</i><i>✦</i><i>✧</i></div>
          <div className={`realistic-tooth ${complete ? 'tooth-joyful' : ''}`}>
            <img className="smile-tooth-art" src={toothArtwork[faceIndex]} alt="" draggable="false"/><i className="cavity-cover" style={{opacity:progress[0]}}/>
            {progress[0] < 1 && marks.map((mark, index) => <i key={index} className="tooth-mark" style={{ left: mark.left, top: mark.top, width: mark.size, height: mark.size, opacity: Math.max(0, 1 - progress[0] * 1.15) }}/>) }
            {progress[0] >= 1 && <div className="tooth-glow">✦</div>}
          </div>
          {toolVisible && <div className={`moving-tool moving-${current.id}`} style={{ left: `${brushPosition.x}%`, top: `${brushPosition.y}%` }}>{stage === 0 ? <ToothbrushIcon size={58}/> : stage === 1 ? <Waves size={48}/> : <Droplets size={48}/>}</div>}
          {!toolVisible && !complete && <button className="pick-up-tool" onClick={beginStage}> <current.Icon size={18}/> Pick up {current.id === 'brush' ? 'toothbrush' : current.id === 'floss' ? 'floss' : 'rinse tool'} </button>}
          {toolVisible && !complete && <div className="drag-hint">{dragging ? 'Move across the tooth…' : 'Press and move across the tooth'}</div>}
          <div className="playground-bottom"><span>MOVE YOUR POINTER OR FINGER ACROSS THE TOOTH</span><span>{Math.round(progress[stage] * 100)}% this step</span></div>
        </div>
        <aside className="smile-step-panel"><span className="eyebrow">Your little mission</span><h3>{complete ? 'You made it smile!' : current.name}</h3><p>{complete ? 'All three playful steps are complete. Look at that joyful expression!' : current.instruction}</p>
          <div className="smile-step-list">{stages.map((item, index) => <button key={item.id} className={`smile-step ${stage === index ? 'active' : ''} ${progress[index] >= 1 ? 'finished' : ''}`} onClick={() => { setStage(index); setToolVisible(true); setDragging(true) }}><span className="smile-step-icon"><item.Icon size={19}/></span><span><b>{item.name}</b><small>{progress[index] >= 1 ? 'Completed' : `Step 0${index + 1}`}</small></span>{progress[index] >= 1 && <CheckCircle2 size={18}/>}</button>)}</div>
          {!complete && <div className="step-progress"><div><span>Step progress</span><b>{Math.round(progress[stage] * 100)}%</b></div><div className="progress-track"><i style={{ width: `${progress[stage] * 100}%` }}/></div></div>}
          {progress[stage] >= 1 && stage < 2 && <button className="button button-navy full-button" onClick={nextStage}>Next step <Sparkles size={16}/></button>}
          {complete && <div className="smile-finish"><Sparkles/><b>That’s a joyful smile!</b><span>Try the activity again.</span></div>}
          <button className="reset-button" onClick={reset}><RotateCcw size={15}/> Start again</button>
        </aside>
      </div>
      <div className="game-message"><b>{complete ? 'A happy ending!' : 'A little reminder'}</b><p>This is a playful visual activity, not a dental treatment simulator. Brushing does not repair cavities. A qualified dental professional can assess and treat tooth decay.</p></div>
    </div></section>
    <section className="section-pad"><div className="wrap fact-strip"><Reveal><span className="eyebrow">A few good habits</span><h2>Small routines make<br/><em>a meaningful difference.</em></h2></Reveal><div className="fact-list">{[['01','Brush twice daily','Use fluoride toothpaste and brush gently for around two minutes.'],['02','Clean between teeth','Use floss or another recommended interdental cleaner daily.'],['03','Keep regular check-ups','Ask your dental professional how often you should visit.']].map(([n,t,d])=><Reveal key={n}><div className="fact-row"><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div></div></Reveal>)}</div></div></section>
    <p className="wrap demo-note">Important: This is a fictional educational game. Brushing and flossing do not repair cavities. Seek advice from a qualified dental professional about dental concerns.</p>
  </>
}
