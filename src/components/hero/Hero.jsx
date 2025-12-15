import React from 'react'
import './hero.css'
import profile_img from '../../assets/profile_img.JPEG'
const Hero = () => {
  return (
     <div>
            
            <div className='hero'>
                <img src={profile_img} alt=""  />
                <h1><span>Hi, I'm Swagata,</span> Fullstack Developer</h1>
                <p> I'm a web developer with a passion for creating beautiful and functional websites. </p>
                <div className='hero-action'>
                  <button className='hero-connect'>Connect With Me</button>
                <button className='hero-resume'>My resume</button>
                </div>
            </div>
    
        </div>
  )
}

export default Hero