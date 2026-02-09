'use client'
import Image from "next/image"
import { GiBlackHandShield } from "react-icons/gi";

function Hero() {
  return (
    <div className="h-[400px] w-full ">
      <div className="w-[1150px] mx-auto flex h-full items-center justify-between">
        {/* text */}
        <div className="text-start w-[550px] h-full">
          <div className="mt-[50px] flex flex-col gap-[15px]">
            {/* logo */}
           <div className="flex items-center gap-[10px] ">
            <div onClick={() => localStorage.removeItem("persist:root")} className="font-bold text-[50px] text-[#a52c2d] mask-t-from-50% mask-t-to-100%">
              GOGYOY
            </div>
            <div className="font-bold text-[13px] bg-[#a52c2d] border border-white rounded text-white px-2 py-1">
              Academy
            </div>
           </div>
            {/* end logo */}

            {/* first text */}
            <div className="text-[30px] font-semibold tracking-wide">
              Where learners and instructors grow together
            </div>
            {/* end first text */}

            {/* second text */}
            <div className="text-[15px] font-light tracking-wide opacity-70 selection:bg-[#a52c2c] selection:text-white">
              Learn new skills, teach amazing content, and join a global learning community
            </div>
            {/* end second text */}

          </div>

          
        </div>
        {/* image */}
        <div className="w-[370px] h-[470px] mt-[-15px]">
          <Image
           src = '/hero.png'
           alt='image'
           width={4000}
           height={4000}
           className="w-full h-full bg-cover "
          />
        </div>
      </div>
      <div className=" flex flex-col gap-[3px] items-center justify-center">
        <div className="h-[1.7px] w-[700px] bg-black opacity-50" />
        <div className="h-[1.5px] w-[650px] bg-black opacity-50" />
      </div>
    </div>
  )
}

export default Hero
