import React from 'react'
import { CONTACT } from '../constants'

const Contact = () => {
  return (
   <section className='py-16 px-4 text-center' id='contact'>
    <h2 className='mb-8 text-center text-3xl lg:text-4xl'> Contact US

    </h2>
  <div className="text-neutral-400">
  {CONTACT.map((detail) => (
    <p
      key={detail.key}
      className="mb-4 my-20 border-b-2 pb-4 border-amber-200 text-center text-2xl lg:text-3xl tracking-tighter"
    >
      {detail.value}
    </p>
  ))}
</div>

   </section>
  )
}

export default Contact
