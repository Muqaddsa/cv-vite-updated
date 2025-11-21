import React from 'react'

export default function About(){
  return (
    <div className="card about">
      <h3 className="section-title">About Me</h3>
      <p>
        Motivated 7th-semester BS Computer Science student at UMT passionate about building clean,
        responsive web interfaces. Skilled with JavaScript and React, and experienced through academic mini-projects.
      </p>
      <div className="hr" />
      <div style={{display:'flex',justifyContent:'space-between',gap:20}}>
        <div>
          <div style={{fontWeight:700}}>Email</div>
          <div className="contact-list">muqaddsa.asim@gmail.com</div>
        </div>
        <div>
          <div style={{fontWeight:700}}>Location</div>
          <div className="contact-list">Lahore, Pakistan</div>
        </div>
      </div>
    </div>
  )
}
