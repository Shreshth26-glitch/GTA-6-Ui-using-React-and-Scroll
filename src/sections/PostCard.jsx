import React from 'react'
import { gsap } from "gsap";
import { useRef } from "react"
import overlay from "../assets/images/overlay.webp";
import postcardVd from "../assets/videos/postcard-vd.mp4";
import { useGSAP } from '@gsap/react';

const PostCard = () => {

    const videoRef = useRef(null)

   useGSAP(() => {
    // 1. Register ScrollTrigger (Make sure it's imported)
    // gsap.registerPlugin(ScrollTrigger); 

    const video = videoRef.current;

    const setupTimeline = () => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: '.post-card', // Added the DOT for class selector
                start: 'top center',
                end: 'bottom center',
                scrub: true,
            }
        });

        tl.to(video, {
            currentTime: video.duration || 0, // Scrub through video
            ease: 'none', // Scrubbing usually feels better with 'none'
        });
    };

    // 2. Ensure video metadata is loaded before calculating duration
    if (video.readyState >= 2) {
        setupTimeline();
    } else {
        video.onloadedmetadata = setupTimeline;
    }
}, { scope: videoRef }); // Scoping is a best practice with useGSAP


  return (
    <section className='post-card'>
        <div className='animated-gradient-bg'>
            <div className='post-card-wrapper group hover:rotate-1 hover:scale-[1.02] transition duration-700'>
                <img src={overlay} alt='' />

                <video 
                ref={videoRef}
                muted
                playsInline
                autoPlay
                preload="auto"
                src={postcardVd}>
                </video>

                <button className='group:hover:bg-yellow transition duration-700'>
                    Explore Leonida Keys
                </button>
            </div>
        </div>
    </section>
  )
}

export default PostCard
