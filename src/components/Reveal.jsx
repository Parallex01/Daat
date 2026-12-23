import { useEffect, useRef, useState } from 'react'
export default function Reveal({children,className='',delay=0}) {
 const ref=useRef(null),[shown,setShown]=useState(false)
 useEffect(()=>{const node=ref.current;if(!node){return}const io=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){setShown(true);io.disconnect()}},{threshold:.12});io.observe(node);return()=>io.disconnect()},[])
 return <div ref={ref} className={`reveal ${shown?'is-visible':''} ${className}`} style={{'--delay':`${delay}ms`}}>{children}</div>
}