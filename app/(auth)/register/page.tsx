import Link from "next/link";

export default function Register() {
  return (
    <div className="bg-white w-full text-black h-screen text-7xl font-bold flex flex-col justify-center items-center gap-5">
      <h1>Register</h1>
      <Link href={"../landing/about"}>
        <button className="bg-blue-500 justify-center items-center">
          Go to about
        </button>
      </Link>
    </div>
  );
}
