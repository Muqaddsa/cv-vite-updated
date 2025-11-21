import React from 'react'

export default function Experience(){
  return (
    <div className="card">
      <h3 className="section-title">Experience</h3>
      <div className="exp-item">
        <strong>No formal industry experience yet</strong>
        <small>Seeking internships & freelance opportunities</small>
      </div>
      <div className="exp-item">
        <strong>Mini Projects</strong>
        <small>Personal / Academic</small>
        <ul style={{color:'#6b7280'}}>
          <li>Task Manager App (React) — add/edit/delete tasks, persisted to localStorage.</li>
          <li>Portfolio Landing Page — responsive single page showcasing projects.</li>
        </ul>
      </div>
    </div>
  )
}
