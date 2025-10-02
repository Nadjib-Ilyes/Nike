const Button = ({label, iconURL, backgroundColor, borderColor, textColor, fullWidth}) => {
  return (
    <button className={`
      ${backgroundColor ? `${backgroundColor} ${textColor} ${borderColor}`
      : "bg-coral-red text-white  border-coral-red"}
      ${fullWidth && 'w-full'}
      rounded-full font-montserrat text-lg leading-none border flex justify-center items-center gap-4 py-4 px-7  mt-6`}>
        {label}
        {iconURL && <img src={iconURL} alt="arrow right icon" className="w-5 h-5" />}
    </button>
  )
}

export default Button