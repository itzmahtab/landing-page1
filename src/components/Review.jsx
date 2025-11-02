import React from 'react'
import { REVIEW } from '../constants'
import xaviour from '../assets/xaviour.jpeg'

const Review = () => {
  return (
    <section className='container mx-auto mb-8 mt-12 ' id='review'>
        <div className='flex flex-col'>
            <p className='mb-10 text-3xl font-light leading-normal tracking-tighter lg:mx-40 lg:text-[3.5rem]'>
                {REVIEW.content}
            </p>
            <div className='flex items-center justify-center  gap-6'>
                <img src={xaviour} alt="xaviour" className='h-16 w-16 rounded-full object-cover'/>
                <div className='flex flex-col'>
                    <h3 className='text-lg font-bold'>Xaviour Smith</h3>
                    <p className='text-sm font-light'>Food Critic, NYT</p>
                </div>

            </div>

        </div>

    </section>
  )
}

export default Review
