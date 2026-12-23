import Reveal from './Reveal'
export default function PageIntro({eyebrow,title,copy,image,imageClassName='',align='left'}) {
 return <section className={`page-intro ${align==='center'?'center':''}`}><div className="wrap intro-grid"><div><Reveal><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p className="lead">{copy}</p></Reveal></div>{image&&<Reveal delay={120}><div className={`intro-image ${imageClassName}`}><img src={image} alt="" /></div></Reveal>}</div></section>
}