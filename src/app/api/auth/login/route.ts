
import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';
import React from 'react'

export async function Post(request:NextRequest) {

   try{

     const loginData = await request.json();
     console.log(`Register Data: `, loginData)

    const response = await fetch(`${process.env.ISHOP_BASE_URL}/auth/login`,
         {
        method: 'POST',
        headers: {
            'Content-Type' : 'application/json'
        } , 
        body: loginData,

    },
);
const responseData = await response.json();


const cookieData = cookies()
const cookieName = 'refresh_ishop_token';
const cookieValue = responseData?.refreshToken;
(await cookieData).set(cookieName,cookieValue)




return NextResponse.json(responseData);

   } catch(error) {
    console.log(error)
   }

}
