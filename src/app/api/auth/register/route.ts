
import { NextRequest } from 'next/server';
import React from 'react'

export async function Post(request:NextRequest) {

    const registerData = await request;

    const response = await fetch(`${process.env.ISHOP_BASE_URL}/users/user-signup?emailVerified=true`,
         {
        method: 'POST',
        headers: {
            'Content-Type' : 'application/json'
        } , 
        body: JSON.stringify(registerData),

    },
);

}
