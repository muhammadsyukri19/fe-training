"use client";
import Navbar from "@/app/components/navbar/page";
import { useState } from "react";

export default function About() {
  const [todo, setTodo] = useState<string>("Helo");

  const handleConsole = () => {
    console.log("dari syukri");
  };
  return (
    <div className="relative text-black bg-gray-300 w-full min-h-screen overflow-hidden">
      <div className="absolute inset-0 top-0 left-0 w-full h-80 skew-y-4 origin-top">
        <div className="w-full h-full bg-white -skew-y-2 origin-top rounded-4xl"></div>
      </div>
      <div className="relative z-20">
        <Navbar />
        <div className="justify-center items-center flex flex-col mt-20 font-bold text-7xl text-blue-700">
          <h1>To Do</h1>
        </div>
        <div className="flex flex-row bg-white border-2 border-gray-300 w-1/2 h-130 mx-auto mt-10 px-10 py-10 rounded-xl">
          <div className="flex flex-col gap-5 w-full">
            <h3 className="text-gray-700">Add new task</h3>
            <div className="flex flex-row w-full gap-5 justify-center items-center">
              <input
                onChange={(e) => setTodo(e.target.value)}
                className="w-full h-5 p-3 text-3xl underline underline-offset-8"
              ></input>
              <button className="bg-blue-500 w-1/5 h-7 justify-end-safe items-center text-white rounded-lg text-lg">
                <p>Add Todo</p>
              </button>
            </div>

            <div onClick={() => handleConsole()}>{todo}</div>
            <input type="checkbox" className="bg-blue-500"></input>
            <input type="checkbox" className="bg-blue"></input>
          </div>
        </div>
      </div>
    </div>
  );
}
