import React from 'react'
import './about.css'
import profile from '../../assets/profile_img.jpeg'
import theme_pattern from '../../assets/theme_pattern.svg'
const About = () => {
    return (
        <div className='about'>
            <div className='about-title'>
                <h1>About Me</h1>
                <img src={theme_pattern} alt="" />
            </div>
            <div className="about-sections">
                <div className="about-left">
                    <img src={profile} alt="" />
                </div>
                <div className="about-right">
                    <div className="about-para">
                        <p>Hello! I'm Swagata Chatterjee, a passionate web developer with a knack for creating dynamic and responsive websites. With a strong foundation in HTML, CSS, and JavaScript, React.js, Node.js, Express.js, and MongoDB, I specialize in building user-friendly interfaces that provide seamless user experiences.
                        My journey in web development began during my college days, and since then, I've been dedicated to honing my skills and staying updated with the latest industry trends. I enjoy collaborating with clients to bring their visions to life through innovative design and efficient coding practices.</p>
                    </div>
                    <div className="about-skills">
                        <div className="about-skill"><p>HTML & CSS</p><hr style={{ width: "70%" }} /></div>
                        <div className="about-skill"><p>React.js</p><hr style={{ width: "50%" }} /></div>
                        <div className="about-skill"><p>JavaScript</p><hr style={{ width: "70%" }} /></div>
                        <div className="about-skill"><p>Node.js</p><hr style={{ width: "50%" }} /></div>
                        <div className="about-skill"><p>Express.js</p><hr style={{ width: "60%" }} /></div>
                        <div className="about-skill"><p>MongoDB</p><hr style={{ width: "60%" }} /></div>
                    </div>
                </div>
            </div>
            <div className="about-achievements">
                <div className="about-achievement">
                    <h1>1+</h1>
                    <p>YEARS OF EXPERIENCE</p>
                </div>
                <hr/>
                <div className="about-achievement">
                    <h1>10+</h1>
                    <p>PROJECTS COMPLETED</p>
                </div>
            </div>
        </div>
    )
}

export default About