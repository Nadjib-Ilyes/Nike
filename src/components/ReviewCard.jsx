import { star } from '../assets/icons'
const ReviewCard = ({imgURL, customerName, rating, feedback}) => {
  return (
    <div className='flex flex-col justify-center items-center'>
        <img src={imgURL} alt="customer" width={120} height={120} className='object-cover rounded-full' />
        <p className='info-text text-center max-w-sm mt-5'>{feedback}</p>

        <div className='flex gap-2 mt-3'>
            <img src={star} alt="star" width={20} height={20} />
            <p className='info-text'>({rating})</p>
        </div>
        <h3 className='font-palanquin font-bold text-3xl mt-1'>{customerName}</h3>
    </div>
  )
}

export default ReviewCard