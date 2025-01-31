import Image from "next/image";

export default function Navbar() {
  return (
    <div className="flex flex-row w-full border-b-1 border-gray-300 h-10 gap-5 p-8 items-center justify-end">
      <div className="flex flex-col">
        <span className="text-base text-gray-800 font-semibold">
          admin.gmail.com
        </span>
        <span className="text-xs">
          John doe
        </span>
      </div>
      <Image alt="avatar" src={'/avatar.png'} width={35} height={35} className="rounded-2xl"/>
    </div>  
  );
}