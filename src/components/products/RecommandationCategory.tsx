'use client'

import React, { useEffect, useState } from 'react'
import { ProductCardComponent, ProductResponse } from './ProductCardComponent'

type CategoryType = {
    category: string
}
export default async function RcommandationCategory({category}:CategoryType) {

    // api route

    const [products, setProducts] = useState<ProductResponse[]>([])
    useEffect(()=> {
        async function fetchRecommendCategory() {
            const respones = await fetch(`${process.env.NEXT_PUBLIC_DUMMY_BASE_URL}/products/category/${category}`);
            const products = await respones.json();
            setProducts(products.products)

        }

        // calling function
        fetchRecommendCategory();
    },[])

  return (
    <section className='flex gap-4'>
    {

        products.map((pro)=>(
            <ProductCardComponent 
            images={pro.images}
            title={pro.title}
            description={pro.description} 
            price={pro.price}/>
        ))

    }
    </section>
  )
}
