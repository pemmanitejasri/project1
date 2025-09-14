const NavBar = () => {
    return (
        <div className="flex justify-around h-16 items-center border-2 border-b-black">
            <h1 >BlockVerse</h1>
            <button className="text-gray-700  hover:bg-blue-400 px-5 py-2 rounded-lg cursor-pointer">Home</button>
            <div>
                <div className="flex gap-3">
                    <button className="text-gray-700 font-semibold cursor-pointer">sign in</button>
                    <button className="text-whitepx-5 py-2 bg-blue-500">sign up</button>
                </div>
            </div>

        </div>

    )

}
export default NavBar