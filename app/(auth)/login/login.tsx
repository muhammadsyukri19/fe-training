import Link from "next/link";

export default function Login() {
  return (
    <div className="bg-white w-full min-h-screen flex flex-col justify-center px-4">
      <div className="flex flex-col items-center justify-center">
        <h1 className="text-black text-5xl sm:text-7xl font-bold">Sign Up</h1>
        <p className="pt-6 text-gray-400 text-center text-sm sm:text-base">
          Just sign in if you have an account in here. Enjoy our Website
        </p>
      </div>
      <div className="flex w-full h-70 justify-center items-center mt-5">
        <div className="flex flex-col bg-transparent h-full w-lg border-0 rounded-2xl gap-7 p-5">
          <input
            className="w-full h-10 flex-col justify-center bg-transparent border-2 border-blue-500 border-solid rounded-xl p-2 text-black"
            placeholder="Username/Your Email"
          ></input>
          <input
            className="w-full h-10 flex-col justify-center bg-transparent border-2 border-blue-500 border-solid rounded-xl p-2 text-black"
            placeholder="Password"
          ></input>
          <div className="flex justify-between text-black p-2">
            <div className="flex items-center gap-2">
              <input type="checkbox"></input>
              <p>Remember Me</p>
            </div>
            <p>Forgot Password?</p>
          </div>

          <Link href={"/register"}>
            <button className="w-full h-10 bg-blue-500 rounded-xl text-white">
              Log In
            </button>
          </Link>
        </div>
      </div>
      <div className="flex justify-center items-center p-5">
        <p className="text-blue-400">Already have an Square account? Log in</p>
      </div>
    </div>
  );
}
