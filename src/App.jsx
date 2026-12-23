import { BrowserRouter, Routes, Route, ScrollRestoration } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Dentists from './pages/Dentists'
import Services from './pages/Services'
import SmileLab from './pages/SmileLab'
import PatientCorner from './pages/PatientCorner'
import Contact from './pages/Contact'
import BookAppointment from './pages/BookAppointment'
function ScrollToTop(){const {pathname}=window.location;return null}
export default function App(){return <BrowserRouter><Layout><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/dentists" element={<Dentists/>}/><Route path="/services" element={<Services/>}/><Route path="/smile-lab" element={<SmileLab/>}/><Route path="/patient-corner" element={<PatientCorner/>}/><Route path="/contact" element={<Contact/>}/><Route path="/book-appointment" element={<BookAppointment/>}/><Route path="*" element={<Home/>}/></Routes></Layout></BrowserRouter>}