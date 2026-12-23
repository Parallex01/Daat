import { Link } from 'react-router-dom'
export default function BrandLogo() {
  return <Link to="/" className="brand-logo" aria-label="DAAT home">
    <img src="/images/logo/daat-logo.png" alt="DAAT" onError={e => { e.currentTarget.style.display='none'; e.currentTarget.nextSibling.style.display='block' }} />
    <span className="logo-fallback">DAAT</span>
  </Link>
}