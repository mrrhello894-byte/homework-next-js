
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

export default function NotFoundPage() {
  return (
    <div>
         <Image 
         className='mx-auto block'
       src={"https://img.magnific.com/premium-vector/file-folder-mascot-character-design-vector_166742-4413.jpg?semt=ais_hybrid&w=740&q=80"}
       alt="rabit"
       width={500}
       height={500}
       loading="eager"
       />
        <h2 className='text-center text-9xl font-bold'>Not Found</h2>
        <p className='text-center text-7xl font-bold'>Could not find requested resource</p>
        {/* <link href="/">Return Home</link> */}
    </div>
  )
}
