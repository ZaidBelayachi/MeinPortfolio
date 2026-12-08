import React from 'react'
import Tilt from 'react-tilt'
import {motion} from 'framer-motion';

import {styles} from '../styles';
import {services} from '../constants';
import {fadeIn, textVariant} from '../utils/motion';
import { SectionWrapper } from '../hoc';
import { logo } from '../assets';

const ServiceCard = ({index, title, icon}) =>{
  return(
    <Tilt className='xs:w-[250px] w-full'>
      <motion.div variants={fadeIn("right", "spring", 0.5 * index, 0.75)} className='w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card'>
        <div options={{max:45, scale:1, speed:450,}} className='bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col'>
          <img src={icon} alt={title} className='w-16 h-16 object-contain' />
          <h3 className='text-white text-[20px] font-bold text-center'>{title}</h3>
        </div>
      </motion.div>
    </Tilt>
  )
}

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview.</h2>
      </motion.div>

      <div className='mt-6 flex flex-col md:flex-row items-center gap-10'>
        <img className='w-60 h-60 md:w-72 md:h-72 object-contain shrink-0 rounded-2xl ' src={logo} />

        <motion.p className='mt-4 text-secondary text-[17px] max-w-3xl leading-[30px] initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}' variants={fadeIn( "", "", 0.1, 1)}>
          I’m a Full-Stack Web Developer holding a Licence Professionnelle in Computer Science, specializing in React, Next.js, TypeScript, Node.js, and Tailwind CSS. Through both my academic training and two years of dedicated, self-directed engineering, I’ve built complete applications from database schema to deployment—including Shopcart, a full-stack e-commerce platform with Stripe payments and Sanity CMS, and Outpost, a full-stack web application built with modern authentication and cloud database architecture. I’m passionate about writing clean, maintainable code, managing workflows with Git and GitHub, and contributing to a collaborative development team where I can ship reliable products and keep growing as an engineer.
        </motion.p>
      </div>

      
      <br />
      
    </>
  )
}

export default SectionWrapper(About, "about") 