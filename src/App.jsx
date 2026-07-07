import { useState } from 'react'
import './App.css'
import Hero from './pages/Hero'
import ProjectsSection from './pages/ProjectsSection'
import SkillsSection from './pages/SkillsSection'
import ServicesSection from './pages/ServicesSection'
import TestimonialsSection from './pages/TestimonialsSection'
import ContactFooter from './pages/ContactFooter'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Hero/>
    <ProjectsSection/>
    <SkillsSection/>
    <ServicesSection/>
    <TestimonialsSection/>
    <ContactFooter/>
    </>
  )
}

export default App
