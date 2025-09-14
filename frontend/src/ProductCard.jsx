const ProductCard = () => {
    return (
        <div className="border-2 border-black w-[300px] flex flex-col items-center gap-10 bg-blue-300">
            <img src="vite.svg" alt="" className="w-[150px] h-[150px] border-5 rounded-full">

            </img>
            <div className="flex flex-col gap-5 items-center">
                <h2 className="font-bold text-4xl text-blue-400">
                    Product1
                </h2>
                <p className="text-2xl text-blue-100">
                    This is a sample product
                </p>
                <p className="text-3xl text-emerald-500">
                    5454
                </p>
            </div>
            <button className="text-2xl w-[90%] bg-amber-400 py-0.5 rounded-2xl cursor-pointer hover:bg-blue-900">
                Add to cart
            </button>
        </div >
    )
}
export default ProductCard