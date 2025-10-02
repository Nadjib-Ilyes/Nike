import Button from '../components/Button';
import { shoe8 } from '../assets/images';
const SuperQuality = () => {
  return (
    <section id='about-us' className="max-container">
      <div className="flex  justify-between items-center w-full xl:gap-50 gap-10  max-lg:flex-col">
        <div className="lg:w-lg">
            <h3 className="text-5xl font-palanquin font-bold max-sm:text-4xl">We Provide You 
              <span className="text-coral-red"> Super</span> 
              <div className="mt-2"></div>
              <span className="text-coral-red"> Quality </span>
              Shoes
            </h3>
            <p className="info-text mt-5">
              Ensuring premium confort and style, our meticulously crafted footware is designed to elevate your experience, providing you with unmatched quality, innovation, and a touch of elegance.
            </p>

            <p className="info-text mt-5">
              Our dedication to detail and excellence ensures your satisfaction
            </p>

            <div className='mt-11'></div>
            <Button label="View details"/>
        </div>

        <div className='flex-1 flex justify-center items-center max-lg:mt-10'>
            <img src={shoe8} alt="shoe8" width={527} height={522} className='object-contain'/>
        </div>
      </div>
    </section>
  )
}

export default SuperQuality