import Image from "next/image"


function page() {
  return (
    <div className="w-full min-h-screen flex items-center justify-center gap-[30px]">
      <div className="flex flex-col gap-5">
       <div className="w-[350px] font-semibold tracking-wider text-[20px] selection:text-white selection:bg-[#a52c2d]">
        Teacher Dashboard — Manage courses and track performance
       </div>
       <div className="w-[400px] tracking-wider font-mono text-[11px] opacity-50 selection:text-white selection:bg-[#a52c2d]">
        Stay organized and in control with a clear overview of your teaching activity, insights, and tools to help you deliver a better learning experience.
       </div>
      </div>


      <div className="w-[400px] h-[500px]">
       <Image 
        src = '/girl.png'
        alt = 'image'
        width={4000}
        height={4000}
        className="w-full h-full bg-cover"
       />
      </div>
      
    </div>
  )
}

export default page
