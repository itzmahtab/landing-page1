import React from 'react';
import about from '../assets/about.jpeg';
import { ABOUT } from '../constants';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section className="container mx-auto mb-8 py-16" id="about">
      <h2 className="mb-8 text-center text-3xl font-semibold tracking-tighter">
        About Us
      </h2>

      <div className="flex flex-wrap items-center justify-center">
        {/* Image Section */}
        <div className="w-full p-4 lg:w-1/2 flex justify-center">
          <motion.img
            src={about}
            alt="About us"
            className="rounded-3xl lg:-rotate-3 shadow-lg"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          />
        </div>

        {/* Text Section */}
        <div className="w-full px-4 lg:w-1/2">
          <motion.h2
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-4xl font-bold tracking-tighter lg:text-6xl"
          >
            {ABOUT.header}
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="mb-8 mt-2 h-2 w-36 bg-rose-400 lg:-rotate-3"></div>

            < motion.p
            
            initial={{ opacity: 0, y:50 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            className="m-4 text-lg lg:text-2xl leading-relaxed tracking-tight lg:max-w-xl">
              {ABOUT.content}
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
