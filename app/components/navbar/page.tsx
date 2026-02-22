import { Icon } from "@iconify/react";

export default function Navbar() {
  return (
    <>
      <div className="flex flex-row bg-gray-400 w-full h-16 shadow-2xs border-b border-gray-300 z-20">
        <div className="flex bg-white gap-2 min-w-1/6 items-center justify-start p-4">
          <Icon icon="mdi:star" className="ml-2 text-gray-500" />
          <h3 className="text-gray-400">Search (Ctrl +/)</h3>
        </div>
        <div className="flex w-full bg-white justify-end items-center px-10">
          <Icon icon="mdi:account" className="text-gray-600" />
          <h3 className="ml-5">Ahmad Akbar</h3>
        </div>
      </div>
    </>
  );
}
