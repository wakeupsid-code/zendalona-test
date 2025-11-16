import React from 'react'
import Navbar from './navbar'
import Footer from './footer'
import ProjectsSection from './projectsSection'
import ProjectCard from './projectCard'

const Projects = () => {
  return (
  <>
    <Navbar/>
    <ProjectsSection/>
    <ProjectCard/>
    <Footer/>
  </>
  )
}

export default Projects