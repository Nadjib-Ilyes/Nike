import { offer } from '../assets/images'
import { arrowRight} from '../assets/icons'
import Button from '../components/Button'
const SpecialOffers = () => {
  return (
    <section className="max-container flex flex-wrap items-center  max-xl:flex-col-reverse gap-10">
        <div className='flex-1'>
            <img src={offer} alt="specialoffer" width={773} height={687} className='object-contain w-full'/>
        </div>

         <div className="xl:w-xl">
            <h2 className="text-5xl font-palanquin font-bold max-sm:text-4xl">
              <span className="text-coral-red">Special</span>  Offer 
            </h2>
            <p className="info-text mt-5">
              Embark on a shopping journey that redefines your experience with unbeatable deals, from premier selections to incredible savings, we offer unparalleled value taht sets us apart.
            </p>

            <p className="info-text mt-5">
              Navigate a realm of possibilities designed to fulfill your unique desires, surpassing the loftiest expectations, Your journey with us is nothing short of exceptional.
            </p>

            <div className='mt-11 flex flex-wrap gap-4'>
              <Button label="Shop now" iconURL={arrowRight}/>
              <Button label="Learn more" backgroundColor="bg-white" borderColor="border-slate-gray" textColor="text-slate-gray"/>
            </div>
        </div>
    </section>
  )
}

export default SpecialOffers