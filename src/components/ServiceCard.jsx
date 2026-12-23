import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'

export default function ServiceCard({service,index=0}) {
  return <Reveal delay={index*65}>
    <Link to={`/book-appointment?service=${encodeURIComponent(service.title)}`} className="service-card" aria-label={`Book an appointment for ${service.title}`}>
      <div className="service-photo">
        <img src={service.image} alt={service.title} loading="lazy" onError={e=>{e.currentTarget.onerror=null;e.currentTarget.src='/images/services/realistic-dental-arch.png'}}/>
        <span className="photo-arrow" aria-hidden="true"><ArrowUpRight/></span>
      </div>
      <div className="service-card-body">
        <div className="service-category-row">
          <svg className="service-tooth-icon" viewBox="0 0 32 36" aria-hidden="true"><path d="M16 3C9 0 3 4 4 13c1 8 4 19 8 19 3 0 2-10 4-10s1 10 4 10c4 0 7-11 8-19C29 4 23 0 16 3Z" fill="none" stroke="currentColor" strokeWidth="1.8"/><path d="M9 9c2-2 4-2 6-1" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
          <span className="eyebrow">{service.category}</span>
        </div>
        <h3>{service.title}</h3><p>{service.short}</p>
        <span className="text-link">Choose for appointment <ArrowUpRight size={15}/></span>
      </div>
    </Link>
  </Reveal>
}
