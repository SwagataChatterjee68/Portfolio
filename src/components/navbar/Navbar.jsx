import React from 'react'
import './navbar.css'
import theme_pattern from '../../assets/theme_pattern.svg'
const Navbar = () => {
  return (
    <div>

      <div className='navbar'>
        <div className='navbar-logo'>
          <h1>Swagata</h1>
          <img src={theme_pattern} alt="" />
        </div>
        <ul className="nav-menu">
          <li>Home</li>
          <li>About Me</li>
          <li>Services</li>
          <li>Portfolio</li>
          <li>Contact</li>
        </ul>
        <div className="nav-connect">Connect With Me</div>
      </div>

    </div>
  )
}

export default Navbar