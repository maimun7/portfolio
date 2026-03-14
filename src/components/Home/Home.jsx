import React from 'react'
import "./Home.css"
import man from "../../assets/man.png"
import Typewriter from "typewriter-effect"
function Home() {
  return (
    <div id='home'>
      <div className="lefthome">
      <div className="homedetails">
        <div className="line1">I'M</div>
        <div className="line2">MAIMUN</div>
        <div className="line3">
          <Typewriter
          options={{
          strings:["FRONTEND DEVELOPER"],
          autoStart:true,
          loop:true,
          delay:120,
          deleteSpeed:70,
          pauseFor:2000,
          cursor:"|"
          }}
          />
        </div>
        <button>HIRE ME</button>
      </div>
      </div>

      <div className="righthome">
          <img src={man} alt="" />
      </div>
    </div>
  )
}

export default Home
