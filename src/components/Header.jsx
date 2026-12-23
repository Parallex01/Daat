import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import BrandLogo from './BrandLogo'
const links = [
  ['/about','About Us'], ['/dentists','Our Dentists'], ['/services','Services'],
  ['/smile-lab','Smile Lab'], ['/patient-corner','Patient Corner'], ['/contact','Contact Us']
]
export default function Header() {
  const [open,setOpen] = useState(false)
  return <header className="site-header">
    <div className="header-inner wrap">
      <BrandLogo />
      <button className="mobile-menu" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button>
      <nav className={open?'nav-links nav-open':'nav-links'}>
        {links.map(([to,label])=><NavLink key={to} to={to} onClick={()=>setOpen(false)} className={({isActive})=>isActive?'active':''}>{label}</NavLink>)}
        <Link to="/book-appointment" className="nav-book" onClick={()=>setOpen(false)}>Book Appointment <ArrowUpRight size={16}/></Link>
      </nav>
    </div>
  </header>
}