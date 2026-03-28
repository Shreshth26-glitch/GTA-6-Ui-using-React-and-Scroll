import React from 'react'
import xlogo from "../assets/images/x-logo.svg";
import pslogo from "../assets/images/ps-logo.svg";
import logo from "../assets/images/logo.webp";

const ComingSoon = () => {
  return (
    <section className='entrance-message'>
        <div className='h-full col-center gap-10'>
            <img src={logo} alt='logo' className='entrance-logo' />

            <div className='text-wrapper'>
                <h3 className='gradient-title'>
                    Coming <br /> May 26th <br /> 2026
                </h3>
            </div>

            <div className='flex-center gap-10'>
                <img src={pslogo} className='md:w-32 w-20' alt='' />
                <img src={xlogo} className='md:w-52 w-40' alt='' />
            </div>
        </div>
    </section>
  )
}

export default ComingSoon
