'use client'

import { useState } from "react";
import { GrTasks } from "react-icons/gr";

const typeQuestionArr = [
  'Multiple Choice',
  'Multiple Select',
  'True / False',
  'Short Answer',
  'Long Answer',
  'Matching',
  'Fill in the Blank',
  'Ordering',
  'Likert Scale',
  'Image / Audio Question'
];


function Page() {

 const [openOptions , setOpenOptions] = useState(false)
 const [selectedQuestionType , setSelectedQuestionType] = useState('')


 const handleSelectedQuesType = (type : string) => {
  setOpenOptions(false)
  setSelectedQuestionType(type)
 }

  return (
    <div className="w-[1300px] mx-auto py-[30px]">
      {/* header */}
      <div className="w-full font-bold text-[50px] ">
        <div className="flex items-center justify-center gap-7">
          <div>Create a New Quiz</div>
          <GrTasks />
        </div>
      </div>

      {/* end of header  */}
      <div className="w-full flex items-center justify-center">
        <div className="h-[1.2px] w-[50px] bg-black my-[8px] ml-[5px] opacity-50" />
        <div className="h-[1.2px] w-[50px] bg-black my-[8px] ml-[5px] opacity-50" />
        <div className="h-[1.2px] w-[50px] bg-black my-[8px] ml-[5px] opacity-50" />
        <div className="h-[1.2px] w-[50px] bg-black my-[8px] ml-[5px] opacity-50" />
        <div className="h-[1.2px] w-[50px] bg-black my-[8px] ml-[5px] opacity-50" />
        <div className="h-[1.2px] w-[50px] bg-black my-[8px] ml-[5px] opacity-50" />
        <div className="h-[1.2px] w-[50px] bg-black my-[8px] ml-[5px] opacity-50" />
        <div className="h-[1.2px] w-[50px] bg-black my-[8px] ml-[5px] opacity-50" />
        <div className="h-[1.2px] w-[50px] bg-black my-[8px] ml-[5px] opacity-50" />
      </div>

      <div className="w-full mt-[70px] flex ">
        {/* Quiz Information Section */}
        <div className="flex-1">
          <div className="font-semibold tracking-wide text-[25px] text-[#a52c2d]">
            Quiz Information Section :
          </div>
          {/* form */}
          <div className="flex flex-col gap-5 items-start mt-[20px] ml-[10px]">
            <div className="flex items-center justify-around">
              <div className="w-[170px] text-[18px] tracking-wider font-sans">
                Quiz Title :
              </div>
              <div className="rounded-md border-2 px-3 py-2 opacity-50 hover:opacity-100">
                <input className="outline-0 p-0 "/>
              </div>
            </div>

            <div className="flex items-center justify-around">
              <div className="w-[170px] text-[18px] tracking-wider font-sans">
               Description :
              </div>
              <div className="rounded-md border-2 px-3 py-2 opacity-50 hover:opacity-100">
                <input className="outline-0 p-0 "/>
              </div>
            </div>

            <div className="flex items-center justify-around">
              <div className="w-[170px] text-[18px] tracking-wider font-sans">
                Category :
              </div>
              <div className="rounded-md border-2 px-3 py-2 opacity-50 hover:opacity-100">
                <input className="outline-0 p-0 "/>
              </div>
            </div>

            <div className="flex items-center justify-around">
              <div className="w-[170px] text-[18px] tracking-wider font-sans">
                Difficulty :
              </div>
              <div className="rounded-md border-2 px-3 py-2 opacity-50 hover:opacity-100">
                <input className="outline-0 p-0 "/>
              </div>
            </div>

          </div>
          {/* end of form */}
        </div>
        {/* end Quiz Information Section*/}

        {/* question section */}
      <div className="flex-1 border-l pl-[50px]">
        <div className="font-semibold tracking-wide text-[25px] text-[#a52c2d]">
          Create Questions Section :
        </div>

        {openOptions && (
          <div className="w-[400px] h-[250px] border-2 border-b-neutral-500 rounded-lg px-[20px] py-[20px] mt-[12px]">
            <div>Choose the type of question :</div>
            <div className="grid grid-cols-2 gap-2 mt-[10px]">
              {typeQuestionArr.map((type , id) => (
                <div onClick={() => handleSelectedQuesType(type)} key={id} className="cursor-pointer opacity-60 hover:opacity-100 transition-all duration-300 font-serif"> 
                <span>{id+1}</span>. {type}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* questions */}
        <div>

        </div>
        {/* end questions */}

        {!openOptions && (
          <button onClick={() => setOpenOptions(true)} className="font-bold mt-[20px] cursor-pointer opacity-50 hover:opacity-100 transition-all duration-300 rounded-md px-2 py-[0.5px] text-[19px] bg-[#a52c2d] text-white">+</button>
        )}
        
      </div>
      {/* end question section */}


      </div>
    

      
    </div>
  );
}

export default Page;
