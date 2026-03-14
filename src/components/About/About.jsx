import React from 'react'
import "./About.css"
import Card from '../Card/Card'
import java from "../../assets/java.png"
import react from "../../assets/react.svg"
function About() {
  return (
    <div id='about'>
      <div className="leftabout">
        <div className="circle-line">
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
          
        </div>
        <div className="aboutdetails">
          <div className="personalinfo">
            <h1>Personal Info</h1>
            <ul>
              <li>
                <span>NAME</span> : MAIMUN ISLAM
              </li>
              <li>
                <span>AGE</span> : 18 YEARS
              </li>
              <li>
                <span>GENDER</span> : MALE
              </li>
            </ul>
          </div>
          <div className="skills">
            <h1>SKILLS</h1>
            <ul>
              <li>JAVASCRIPT</li>
              <li>REACT</li>
              <li>HTML</li>
              <li>CSS</li>
              <li>BOOTSTRAPT</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="rightabout">
        <Card title="JAVA" image={java}/>
        <Card title="REACT" image={react}/>
      </div>
    </div>
  )
}

export default About
