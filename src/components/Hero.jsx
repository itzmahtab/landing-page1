import React from 'react'
import video from '../assets/hero.mp4'
import logo from '../assets/logo.png'
import hero from '../assets/hero.jpeg'
import { motion } from 'framer-motion'
const Hero = () => {
  return (
  <section className="relative h-screen overflow-hidden">
  <video
    src={video}
    autoPlay
    loop
    muted
    playsInline
    poster={hero}
    className="absolute inset-0 h-full w-full object-cover"
  />
  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/90" />
  <div className="relative z-10 flex h-full flex-col justify-end pb-20 items-center">
    < motion.img 
    initial={{ y: -250, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ delay: 0.2, type: 'spring', stiffness: 120 }}
    opacity={0.8}
    src={logo} alt="restaurant" className="w-full p-4" />
    <p className="p-4 text-lg tracking-tighter text-white">Paris</p>
  </div>
</section>

  )
}

export default Hero
