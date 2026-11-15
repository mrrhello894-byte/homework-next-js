
import ProductDetailDisplayComponent from "@/components/products/detail/ProductDetailDisplayComponent";
import ProductDetailUseSWRComponent from "@/components/products/detail/ProductDetailUseSWRComponent";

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
   searchParams: Promise<{category: string}>
}) {
  const {id} = await params;

  const singleProduct = getSingleProduct(id);

  const {category} = await searchParams;


  return (
    <section>
      <h1>Category:{category.}</h1>
      <ProductDetailDisplayComponent product={singleProduct}/>

    </section>
    

  )
}
