import React, { useRef } from 'react'
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import output1 from "../assets/videos/output1.mp4";

const FirstVideo = () => {
    const videoRef = useRef(null)

    useGSAP(() => {
        gsap.set('.first-vd-wrapper', {marginTop: '-100vh', opacity: 0})

        const tl = gsap.timeline({
            scrollTrigger:{
                trigger: '.first-vd-wrapper',
                start: 'top top',
                end: '+=150% top',
                scrub: true,
                pin: true,
            }
        })

        tl.to('.hero-section', {delay: 0.5, opacity: 0, ease: 'power1.inOut'})
        tl.to('.first-vd-wrapper', {duration: 2, opacity: 1, ease: 'power1.inOut'})

        videoRef.current.onloadedmetadata = () => {
            tl.to(videoRef.current, {currentTime: videoRef.current.duration, duration: 3, ease: 'power1.inOut'}, '<')
        }    
    }, [])
  return (
    <section className='first-vd-wrapper'>
        <div className='h-dvh'>
            <video src={output1} 
            muted
            playsInline
            preload='auto'
            className='first-vd'
            ref={videoRef}></video>
        </div>
    </section>
  )
}

export default FirstVideo
