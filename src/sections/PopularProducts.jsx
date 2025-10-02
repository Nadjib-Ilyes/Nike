import { products } from '../constants'
import PopularProductElement from '../components/PopularProductElement'
const PopularProducts = () => {
  return (
    <section id="products" className="max-container max-sm:mt-12">
        <div>
          <h2 className="text-4xl font-palanquin font-bold">Our <span className="text-coral-red">Popular</span> Products</h2>
          <p className="max-w-lg mt-10 font-montserrat text-slate-gray">
            Experience top-notch quality and style with our sought-after selections discover a world comfort, design, and value
          </p>
          <div className="mt-16 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 sm:gap-6 gap-14 items-center">
              {products.map((product) =>(
                  <PopularProductElement key={product.name} {...product} />
              
              ))}
          </div>
        </div>
    </section>
  )
}

export default PopularProducts