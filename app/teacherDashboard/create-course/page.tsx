
import Image from "next/image"
import Link from "next/link";


function page() {
  return (
    <div className="w-[1100px] mx-auto">
      {/* first sec */}
      <div className="flex items-center justify-between w-[90%] mt-[-20px] ">
          {/* header */}
           <div className="flex flex-col gap-2 ">
            <div className="w-[350px] font-semibold tracking-wider text-[30px] selection:text-white selection:bg-[#a52c2d]">
              Create Course
            </div>
            <div className="w-[400px] tracking-wider font-mono text-[11px] opacity-50 selection:text-white selection:bg-[#a52c2d]">
              Build your course step-by-step — save as draft anytime
            </div>
            <div className="flex items-center gap-2 tracking-wider font-mono text-[11px]  selection:text-white selection:bg-[#a52c2d]">
             <div className="cursor-pointer text-[#a52c2d] opacity-70">Save Draft</div>
             <div>|</div>
             <div className="cursor-pointer text-[#a52c2d] opacity-70">Preview</div>
             <div>|</div>
             <div className="cursor-pointer bg-[#a52c2d] opacity-70 transition-all duration-300 text-white rounded-sm px-1 py-1 hover:opacity-100">Publish</div>
            </div>
           </div>
          {/* end header */}

          {/* image */}
          <div className="w-[200px] h-[250px]">
            <Image 
              src = '/girl2.png'
              alt = 'image'
              width={4000}
              height={4000}
              className="w-full h-full bg-cover"
              />
          </div>
          {/* end image */}
      </div>
      {/* end first sec */}

      <div className="h-[1.7px] w-full bg-black opacity-50" />


      {/* course info sec */}
      <div className="mt-[30px]">
        {/* header */}
        <div className="w-[350px] font-semibold text-[#a52c2d] tracking-wider text-[20px] selection:text-white selection:bg-[#a52c2d]">
          Course Basic Information :
        </div>
        {/* end header */}

        {/* first form */}
        <div className="">
          <div className="flex flex-col w-[430px] gap-5 items-start mt-[20px] ml-[10px]">
            <div className="flex items-center justify-around w-full">
              <div className="w-[200px] text-[18px] tracking-wider font-sans">
                Course Title :
              </div>
              <div className="rounded-md border-2 px-3 py-2 opacity-50 hover:opacity-100">
                <input type="text" className="outline-0 p-0 placeholder:text-[13px]" placeholder="Enter a clear and compelling course title" />
              </div>
            </div>

            <div className="flex items-center justify-around w-full">
              <div className="w-[200px] text-[18px] tracking-wider font-sans">
               Course Subtitle :
              </div>
              <div className="rounded-md border-2 px-3 py-2 opacity-50 hover:opacity-100">
                <input className="outline-0 p-0 placeholder:text-[13px]" placeholder="A short summary of what students will learn"/>
              </div>
            </div>

            <div className="flex items-center justify-around w-full">
              <div className="w-[200px] text-[17px] tracking-wider font-sans">
                Full Course Description :
              </div>
              <div className="rounded-md border-2 px-3 py-2 opacity-50 hover:opacity-100">
                <input className="outline-0 p-0 placeholder:text-[13px]" placeholder="Describe your course in detail"/>
              </div>
            </div>

            <div className="flex items-center justify-around w-full ">
              <div className="w-[200px] flex-1 text-[18px] tracking-wider font-sans">
                Category Selector :
              </div>
              <div className="rounded-md flex-1 w-full border-2 px-3 py-2 opacity-50 hover:opacity-100">
                <select name="cars" id="cars" className="w-full rounded-md text-[14px] opacity-50 cursor-pointer outline-0">
                 <option className="text-[13px]" value="volvo">Arabic</option>
                 <option className="text-[13px]" value="saab">English</option>
                 <option className="text-[13px]" value="mercedes">French</option>
                 <option className="text-[13px]" value="audi">History</option>
                 <option className="text-[13px]" value="audi">Math</option>
                 <option className="text-[13px]" value="audi">Science</option>
                </select>
              </div>
            </div>


            <div className="flex items-center justify-around w-full ">
              <div className="w-[200px] flex-1 text-[18px] tracking-wider font-sans">
                Course Level :
              </div>
              <div className="rounded-md flex-1 w-full border-2 px-3 py-2 opacity-50 hover:opacity-100">
                <select name="cars" id="cars" className="w-full rounded-md text-[14px] opacity-50 cursor-pointer outline-0">
                 <option className="text-[13px]" value="volvo">level 1</option>
                 <option className="text-[13px]" value="saab">level 2</option>
                 <option className="text-[13px]" value="mercedes">level 3</option>
                </select>
              </div>
            </div>

          </div>
        </div>
        {/* end first form */}
      </div>
      {/* end course info sec */}
    </div>
  )
}

export default page
