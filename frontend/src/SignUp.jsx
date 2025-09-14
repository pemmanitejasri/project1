const SignUp = () => {
    return (
        <div className="flex items-center flex-col ">
            <h1 className="text-2xl text-blue-700">Join BlockVerse</h1>
            <p className=" text-xl text-gray-400 text-center">Create your account and start your Blogging journey today</p>
            <form className="flex flex-col border-1 border-black w-1/3 py-7 items-center">
                <div className="w-[90%] flex=col gap-2" >
                    <p className="text-xl text-gray-500 font-semibold">Full Name</p>
                    <input type="text" placeholder="Enter your full name" className="border-1 border-gray-500 w-full py-4 px-3 rounded-2xl focus:outline-none focus border-purple-400" />
                </div>
                <div className="w-[90%] flex=col gap-2" >
                    <p className="text-xl text-gray-500 font-semibold">Email</p>
                    <input type="email" placeholder="Enter your Email" className="border-1 border-gray-500 w-full py-4 px-3 rounded-2xl focus:outline-none focus border-purple-400" />
                </div>
                <div className="w-[90%] flex=col gap-2" >
                    <p className="text-xl text-gray-500 font-semibold">Password</p>
                    <input type="password" placeholder="Enter your password" className="border-1 border-gray-500 w-full py-4 px-3 rounded-2xl focus:outline-none focus border-purple-400" />
                </div>
                <div className="w-[90%] flex=col gap-2" >
                    <p className="text-xl text-gray-500 font-semibold">Confirm Password</p>
                    <input type="password" placeholder="Enter confirm password" className="border-1 border-gray-500 w-full py-4 px-3 rounded-2xl focus:outline-none focus border-purple-400" />
                    
                </div>
                <div className="flex gap-2 border-1 border-gray-500 w-[90%] px-4 py-5 rounded-xl items-center justify-center mt-5 mb-5">
                        <input type="checkbox" name="" id="" className="" />
                        <p>I Agree to Terms of service and Privacy Policy</p>
                    </div>
                <button className="w-[90%]  bg-purple-600 py-4 text-white rounded-xl font-semibold ">
                    Create Account
                </button><div className=" border-[0.5px] border-gray-300 w-[90%] " > Already have a account?<span className="text-purple-500">sign in here</span></div>
                <p className="text-gray-400 font-semibold ">Back to Home</p>
            </form>
        </div>
    )
}
export default SignUp