import Button from '../components/Button';
import { arrowRight } from '../assets/icons'
import { statistics, shoes} from '../constants'
import { bigShoe1 } from '../assets/images';
import ShoeCard from '../components/ShoeCard';
import { useState } from 'react';
const Hero = () => {
  const [bigShoe, setBigShoe] = useState(bigShoe1)
  return (
    <section id="home" className="w-full min-h-screen flex flex-col justify-center gap-20 xl:flex-row max-container">
      <div className="relative xl:w-2/5 flex flex-col justify-center items-start w-full max-xl:padding-x padding-l">
        <p className="text-coral-red font-montserrat text-xl md:pt-30 py-10 max-md:pt-40">Our summer collections</p>
        <h1 className='text-[min(10vw,90px)] font-palanquin font-bold '>
          <span className='xl:bg-white xl:whitespace-nowrap relative z-10 pr-20'>The new Arrival </span><br /> 
          <span className='text-coral-red'>Nike </span> Shoes
        </h1>


        <p className='text-gray-500 font-montserrat text-lg max-w-sm max-sm:mt-10 leading-8 mb-14 mt-6'>
          Discover stylish Nike arrivals, quality comfort, and innovation for your active life.
        </p>

        <Button label="Shop now" iconURL={arrowRight} />

        <div className='flex gap-16 w-full mt-20'>
            {statistics.map(stats => (
                <div key={stats.label}>
                    <p className='text-4xl font-palanquin font-bold'>{stats.value}</p>
                    <p className='text-gray-500 font-montserrat leading-7'>{stats.label}</p>
                </div>
            ))}
        </div>
      </div>
      <div className='relative flex-1 flex justify-center items-center xl:min-h-screen max-xl:py-40 bg-primary bg-hero bg-cover bg-center max-sm:mt-5'>
          <img src={bigShoe} alt="image alternative d'un big shoe"  width={610} height={502} className='object-contain relative z-10 '/>

          <div className='flex sm:gap-6 gap-4 absolute -bottom-[5%] -left-[-10%] max-sm:px-6'>
              {shoes.map((shoe) => (
                  <div key={shoe}>
                    <ShoeCard shoe={shoe} changeShoe={(shoe) => setBigShoe(shoe) } bigShoe={bigShoe}/>
                  </div>
              ))}
          </div>
      </div>
    </section>
  )
}

export default Hero

