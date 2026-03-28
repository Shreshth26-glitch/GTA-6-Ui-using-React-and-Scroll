import React, { useRef } from 'react'
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import output2 from "../assets/videos/output2.mp4";

const SecondVideo = () => {
    const videoRef = useRef()

    useGSAP(() => {
        gsap.set('.lucia', {marginTop: '-50vh', opacity: 0})

        const tl = gsap.timeline({
            scrollTrigger:{
                trigger: '.lucia',
                start: 'top top',
                end: '+=150%',
                scrub: 2,
                pin: true,
            }
        })

        tl.to('.lucia', {duration: 1, opacity: 1, ease: 'power1.inOut'})

        videoRef.current.onloadedmetadata = () => {
            tl.to(videoRef.current, {currentTime: videoRef.current.duration, duration: 3, ease: 'power1.inOut'}, '<')
        }    
    }, [])
  return (
    <section className='lucia'>
        <div className='h-dvh'>
            <video src={output2} 
            muted
            playsInline
            preload='auto'
            className='size-full object-cover second-vd'
            style={{
                objectPosition: '15% 0%'
            }}
            ref={videoRef}></video>
        </div>
    </section>
  )
}

export default SecondVideo
