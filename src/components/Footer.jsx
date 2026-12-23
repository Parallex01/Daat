import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin, Phone, Mail } from 'lucide-react'
import BrandLogo from './BrandLogo'
export default function Footer() {
 return <footer className="site-footer"><div className="wrap footer-grid">
   <div><BrandLogo/><p className="footer-note">Thoughtful dental care begins with a conversation. Discover a calmer, more considered approach to your smile.</p><span className="demo-pill">Website template · Demo content</span></div>
   <div><h4>Explore</h4><Link to="/about">About DAAT</Link><Link to="/dentists">Our Dentists</Link><Link to="/services">Dental Services</Link><Link to="/smile-lab">Smile Lab</Link></div>
   <div><h4>Visit & connect</h4><p><MapPin size={15}/> 24, Sample Wellness Avenue, Haldwani, Uttarakhand — Demo address</p><p><Phone size={15}/> +91 98765 43210</p><p><Mail size={15}/> hello@daat-demo.in</p></div>
   <div><h4>Ready when you are</h4><p>Explore the sample appointment journey.</p><Link className="footer-cta" to="/book-appointment">Book a visit <ArrowUpRight size={16}/></Link></div>
 </div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} DAAT. Demo website template.</span><span>Designed around your smile.</span></div></footer>
}