import React from 'react'
import missionImg from '../assets/mission.jpeg'
import mission from '../assets/mission.mp4'
import { motion } from 'framer-motion'
const Mission = () => {
  return (
    <section id='mission' className='my-20 px-4 text-center lg:my-40'>
      <h2 className='mb-8 text-3xl font-bold tracking-tighter lg:text-4xl'>Our Mission</h2>
      <div className='relative items-center justify-center'>
        <motion.video
        initial={{opacity:0, scale:0.8}}
        whileInView={{opacity:1, scale:1}}
        transition={{duration:0.8}}
        
        className='w-full rounded-3xl ' autoPlay
        muted loop playInline poster={missionImg}
        >
            <source src={mission} type='video/mp4'/>


        </motion.video>
      </div>
      < motion.p
      initial={{opacity:0, y:20}}
      whileInView={{opacity:1, y:0}}
      transition={{duration:0.8, delay:0.2}}
      
      className='mx-auto max-w-2xl text-sm leading-relaxed lg:text-base'>
        At Gourmet Haven, our mission is to create an unforgettable dining experience that delights the senses and nurtures the soul. We are committed to using the freshest, locally-sourced ingredients to craft innovative dishes that celebrate global flavors while honoring traditional culinary techniques. Our passionate team strives to provide exceptional service in a warm and inviting atmosphere, fostering a sense of community and connection among our guests. We believe that food is more than sustenance; it is a celebration of culture, creativity, and togetherness. Join us on this culinary journey as we explore new tastes and create lasting memories.
      </motion.p>
    </section>
  )
}

export default Mission
