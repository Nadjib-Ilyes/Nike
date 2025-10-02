import {star} from '../assets/icons'
const PopularProductElement = ({imgURL, name, price}) => {
  return (
    <div className="flex flex-1 flex-col w-full max-sm:w-full max-sm:items-center">
        <img src={imgURL} alt="" width={282} height={282}/>
        <div className="mt-8 flex justify-start gap-2.5">
            <img src={star} alt="" width={24} height={24} />
            <p className='font-montserrat text-xl leading-normal text-slate-gray'>(4.5)</p>
          
        </div>
        <h3 className='mt-2 font-palanquin font-semibold text-2xl leading-normal'>{name}</h3>
        <h3 className='mt-2 font-montserrat font-semibold text-coral-red text-xl leading-normal'>{price}</h3>
    </div>
  )
}

export default PopularProductElement