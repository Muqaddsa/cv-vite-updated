import React from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Education from './components/Education'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Footer from './components/Footer'

export default function App(){
  return (
    <div className="site">
      <Hero />
      <main className="container">
        <section className="card two-col">
          <div className="left">
            <About />
            <Skills />
          </div>
          <div className="right">
            <Education />
            <Experience />
            <Projects />
          </div>
        </section>
        <Footer />
      </main>
    </div>
  )
}
