import React from 'react'
import navLogo from "../assets/images/nav-logo.svg";
import menu from "../assets/images/menu.svg";

const Navbar = () => {
  return (
    <nav>
        <img src={navLogo} className='scale-90' alt='' />
        <img src={menu} className='w-10' alt='' />
    </nav>
  )
}

export default Navbar
