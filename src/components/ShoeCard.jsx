
const ShoeCard = ({shoe, changeShoe, bigShoe}) => {

    console.log(shoe.bigShoe)
    console.log(bigShoe)
 const handleImage = () => {
    if (shoe.bigShoe !== bigShoe){
        changeShoe(shoe.bigShoe)
    }

   
 }
  return (
    <div className={`rounded-xl border-2 cursor-pointer max-sm:flex-1
        ${
            shoe.bigShoe === bigShoe ? "border-coral-red" : "border-transparent"
        }`}
    onClick={handleImage}>
        <div className="flex justify-center items-center bg-card bg-cover bg-center sm:w-40 sm:h-40 max-sm:p-4">
            <img src={shoe.thumbnail} alt="shoe collection" width={127} height={103} className="object-contain " />
        </div>
    </div>
  )
}

export default ShoeCard