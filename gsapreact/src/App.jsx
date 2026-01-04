import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React, { useRef, useState } from 'react'

const App = () => {
  const [circle,setCircle]=useState()
  const random=gsap.utils.random(-300,300,10)
  const boxref=useRef()
  useGSAP(()=>{
    gsap.to(".circle",{
      rotate:circle
    })
  },[circle])
  return (
    <main>
      {/* <div ref={boxref} className="box">

      </div> */}
     <div className="circle">
      
      </div> 
      <button onClick={()=>{
        setCircle(random)

      }}>Move</button>
    </main>
  )
}

export default App
