import React from 'react'

const skills = [
  {name:'HTML', level:85, style:'progress-blue'},
  {name:'CSS', level:80, style:'progress-blue'},
  {name:'JavaScript', level:70, style:'progress-blue'},
  {name:'React', level:68, style:'progress-green'},
  {name:'Node.js', level:55, style:'progress-green'}
]

export default function Skills(){
  return (
    <div className="card">
      <h3 className="section-title">Professional Skills</h3>
      {skills.map(s => (
        <div className="skill-row" key={s.name}>
          <div className="skill-name">{s.name}</div>
          <div className="skill-bar">
            <div className={"skill-progress " + s.style} style={{width: s.level + '%'}}></div>
          </div>
        </div>
      ))}
    </div>
  )
}
