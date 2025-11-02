import React from 'react'
import {CUSINES} from '../constants/'
const Expertise = () => {
  return (
   <section id='expertise'>
    <h2 className='my-8 text-center text-3xl tracking-tighter'> Our Expertise</h2>
    <div className='container mx-auto px-4'>
        {CUSINES.map((cuisine, index)=>(
            <div key={index} className='mb-8 rounded-3xl bg-neutral-800 p-6 shadow-lg lg:flex lg:items-center'>
                <img src={cuisine.image} alt={cuisine.name} className='mb-4 w-full rounded-2xl lg:mb-0 lg:mr-6 lg:w-1/3'/>
                <div>
                    <h3 className='mb-2 text-2xl font-bold tracking-tighter'>{cuisine.name}</h3>
                    <p className='text-sm leading-relaxed'>{cuisine.description}</p>
                </div>
            </div>
        ))}


         
    </div>

   </section>
  )
}

export default Expertise
