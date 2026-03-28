import React from 'react'
import { useGSAP } from '@gsap/react';
import { gsap } from "gsap";
import { useRef } from "react"
import output3 from "../assets/videos/output3.mp4";


const Final = () => {
    const videoRef = useRef(null)

    useGSAP(() => {
        gsap.set('final-content', { opacity: 0 })

        gsap.timeline({
            scrollTrigger: {
                trigger: '.final',
                start: 'top top',
                end: '90% top',
                scrub: true,
                pin: true
            }
        })

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: '.final',
                start: 'top 80%',
                end: '90% top',
                scrub: true,
            }
        })
        tl.to('.final-content', { opacity: 1, duration: 1, scale: 1.2, ease: 'power1.inOut' })

        videoRef.current.onloadedmetadata = () => {
            tl.to(videoRef.current, { currentTime: videoRef.current.duration, duration: 3, ease: 'power1.inOut' }, '<')
        }
    })
    return (
        <section className='final'>
            <div className='final-content size full'>
                <video
                    ref={videoRef}
                    muted
                    playsInline
                    preload='auto'
                    className='size-full object-cover'
                    src={output3}>
                </video>
            </div>
        </section>
    )
}

export default Final
