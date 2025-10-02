
const ServiceCard = ({imgURL, label, subtext}) => {
  return (
    <div className="flex-1 px-10 py-16 sm:w-[350px] sm:min-w[350px] w-full rounded-[20px] shadow-3xl">
        <div className="w-11 h-11 rounded-full flex justify-center items-center bg-coral-red">
            <img src={imgURL} alt="icon" width={24} height={24} className="object-contain" />
        </div>
        <h3 className="mt-5 font-palanquin text-3xl font-bold leading-normal">{label}</h3>
        <p className="mt-3 font-montserrat text-lg leading-normal break-words text-slate-gray">{subtext}</p>
    </div>
  )
}

export default ServiceCard