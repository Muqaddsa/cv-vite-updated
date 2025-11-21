import React from 'react'

export default function Hero(){
  return (
    <header className="hero">
      <div className="hero-inner">
        <div className="hero-avatar">
          <img src="/avatar.svg" alt="MA" style={{width:'100%',height:'100%',objectFit:'cover'}}/>
        </div>
        <div className="hero-title">
          <h1 className="hero-name">Muqaddsa Asim</h1>
          <div className="hero-role">BS Computer Science — 7th Semester, UMT</div>
          <div className="badges">
            <a className="btn btn-outline" href="/resume.pdf" download>Download CV</a>
            <a className="btn btn-primary" href="#contact">Contact</a>
          </div>
        </div>
        <div style={{textAlign:'right'}}>
          <div style={{fontSize:13,opacity:0.95}}>muqaddsa.asim@gmail.com</div>
          <div style={{fontSize:13,opacity:0.95,marginTop:8}}>Lahore, Pakistan</div>
        </div>
      </div>
    </header>
  )
}
