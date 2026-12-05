
import { NextRequest, NextResponse } from 'next/server';
import React from 'react'

export async function Post(request:NextRequest) {

   try{

     const registerData = await request.json();

    const response = await fetch(`${process.env.ISHOP_BASE_URL}/users/user-signup?emailVerified=true`,
         {
        method: 'POST',
        headers: {
            'Content-Type' : 'application/json'
        } , 
        body: registerData,

    },
);
const responseData = await response.json();
return NextResponse.json(responseData);

   } catch(error) {
    console.log(error)
   }

}
