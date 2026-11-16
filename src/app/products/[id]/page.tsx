
import ProductDetailDisplayComponent from "@/components/products/detail/ProductDetailDisplayComponent";
import ProductDetailUseSWRComponent from "@/components/products/detail/ProductDetailUseSWRComponent";
import RcommandationCategory from "@/components/products/RecommandationCategory";
import { Suspense } from "react";

export const instant = false

const getSingleProduct = (proId: number) => 
  fetch(`${process.env.DUMMY_BASE_URL}/products/${proId}`)
  .then(data => data.json())
  .then(product => product)
  .catch(error => error)

export default async function ProductDetailPage({
  params,
  searchParams
}:{
   params: Promise<{id: number}>
   searchParams: Promise<{ [key: string]: string }>
}) {
  const {id} = await params;

  const singleProduct = getSingleProduct(id);

  const {category = ''} = await searchParams;


  return (
    <section>

      <Suspense fallback={<h1>Loading...</h1>}>

      {/* <h1>Category:{category}</h1> */}
      <ProductDetailDisplayComponent product={singleProduct}/>

      {/* recommandation */}
      <h1>Recommentdation Product</h1>
      <RcommandationCategory category={category}/>
      </Suspense>
    </section>
    

  )
}
