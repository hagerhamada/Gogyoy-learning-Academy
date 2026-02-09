import Image from "next/image"


function CourseCard() {
  return (
    <div className="w-[370px] h-[300px] shadow-lg hover:w-[375px] hover:h-[305px] transition-all duration-300 border-[#5e5c5c] py-[8px] px-[8px] rounded-br-[13px] rounded-lg font-sans border cursor-pointer ">
      {/* image */}
       <div className="rounded-md border border-[#5e5c5c] opacity-70 hover:opacity-100 transition-all duration-300  overflow-hidden h-[170px]">
        <Image
         src={'/course1.jpg'}
         alt="image"
         width={4000}
         height={4000}
         className="w-full h-full bg-cover "
        />
       </div>
      {/* end of image */}

      <div className="text-[#a52c2d] mt-[10px] font-semibold opacity-80">
        Course Name : <span className="text-black">JavaScript Essentials</span>
      </div>

      <div className="text-[#a52c2d] mt-[10px] font-semibold opacity-80">
        Instructor : <span className="text-black">Ahmed Mohamed</span>
      </div>

     <div className="text-[#a52c2d] mt-[10px] w-[85%] mx-auto font-semibold opacity-80 flex items-center justify-between">
        <div>★★★★☆ <span>(4.5)</span></div>
        <div>400E</div>
      </div>

    </div>
  )
}

export default CourseCard
