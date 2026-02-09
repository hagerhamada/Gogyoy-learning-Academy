import { GiBlackHandShield } from "react-icons/gi";
import { LuSearchCode } from "react-icons/lu";

function Navbar() {
  return (
    <div className="w-full h-[70px] border-b-[3px] border-black ">
      <div className="xl:w-[1300px] mx-auto h-full flex items-center justify-between">
        {/* first sec */}
        <div className="flex items-center gap-7">
          {/* logo */}
          <div className="flex items-center gap-[4px]">
           <GiBlackHandShield color="#a52c2d" size={20} />
           <div className="font-bold text-[20px] text-[#a52c2d]">
            GOGYOY
           </div>
          </div>
          <div className="">
            Explore
          </div>
        </div>
        {/* second sec */}
        <div className="w-[250px] px-[8px] py-[5px] flex items-center justify-between border rounded rounded-tr-2xl ">
          <input className="p-0 w-fit outline-0 bg-transparent " placeholder="search any courses" />
          <div className="cursor-pointer">
           <LuSearchCode />
          </div>
        </div>
        {/* third sec */}
        <div className="flex items-center gap-7 ">
          {/* todo : make Teach for teacher */}
          <div className="cursor-pointer hover:text-[#a52c2d] transition-all duration-300">
            My Learning
          </div>
          <div className="cursor-pointer hover:text-[#a52c2d] transition-all duration-300">
            Business
          </div>
          <div className="cursor-pointer hover:text-[#a52c2d] transition-all duration-300">
            Sign Up
          </div>
        </div>
          {/* end of sections */}
      </div>
    </div>
  )
}

export default Navbar
