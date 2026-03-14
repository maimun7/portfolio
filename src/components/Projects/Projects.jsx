import React from 'react'
import Card from '../Card/Card'
import edu from "../../assets/edu.png"
import prtf from "../../assets/prtf.png"
import dweb from "../../assets/dweb.png"
import "./Projects.css"

function Projects() {
  return (
    <div id="projects">
      <h1 id='pfont'>PROJECTS</h1>
      <div className="slider">
        <Card title="Eduford University" image={edu}/>
        <Card title="Personal Portfolio" image={prtf}/>
        <Card title="Dwebworld" image={dweb}/>
        
      </div>
    </div>
  )
}

export default Projects
