
"use client"

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import React from 'react'

export default function SearchPage() {
  // use pathname
 const pathName =  usePathname();
//  use router
const router = useRouter();
// usesearchparam
const searchparams = useSearchParams();
  return (
    <div>
        PathName: {pathName}
        
        <button className='border p-4 rounded' onClick={() => router.push('/')}>HomePage</button>
        {/*forward */}
        <button className='border p-4 rounded' onClick={() => router.forward()}>NextPage</button>
        {/* backward */}
        <button className='border p-4 rounded' onClick={() => router.back()}>Back from previous page</button>

        {/* search param */}
        Search Params = {searchparams.get('category')}

    </div>
  )
}
