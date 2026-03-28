import React from 'react'
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import jason2 from "../assets/images/jason-2.webp";
import jason1 from "../assets/images/jason-1.webp";
import jason3 from "../assets/images/jason-3.webp";

const Jason = () => {

    useGSAP(() => {
        gsap.set('.jason', {marginTop: '-80vh'})

        gsap.timeline({
            scrollTrigger:{
                trigger: '.jason',
                start: 'top 90%',
                end: '10% center',
                scrub: 2,
            }
        }).to('first-vd', {opacity: 0, duration: 1, })

        gsap.to('.jason .img-box', {
            scrollTrigger: {
                trigger: '.jason',
                start: 'top center',
                end: '80% center',
                scrub: 2
            }, y: -300, duration: 1, ease: 'power1.inOut'
        }, '<')
    })
  return (
    <section className='jason'>
        <div className='max-w-lg jason-content'>
            <h1>Jason Duval</h1>
            <h2>Jason wants an easy life, but things just keep getting harder.</h2>
            <p>Jason grew up around gifters and crooks. After a stint in the Army trying to shake off his troubled teens, he found himself in the keys doing what he knows best, owrking for local drug runners. it might be time to tyr something new. </p>

            <div className='jason-2'>
                <img src={jason2} alt='' />
            </div>
        </div>

        <div className='space-y-5 mt-96 img-box'>
            <div className='jason-1'>
                <img src={jason1} />
            </div>
            <div className='jason-3'>
                <img src={jason3} />
            </div>
        </div>
    </section>
  )
}

export default Jason
