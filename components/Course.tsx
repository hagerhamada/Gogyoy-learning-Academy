import CourseCard from "./CourseCard"


function Course() {
  return (
    <div className="mt-[80px] w-[1300px] mx-auto">
      <div className="font-bold tracking-wider font-stretch-90% text-[35px] mask-t-from-50% mask-t-to-100%">
        Trending Courses :
      </div>

      <div className="h-[1.2px] w-[320px] bg-black my-[8px] ml-[5px] opacity-50" />


      <div className="text-[16px] ml-[6px] mt-[17px] font-light font-serif tracking-wide opacity-60 selection:bg-[#a52c2c] selection:text-white ">
        See what learners are taking right now, explore the most popular courses, and join them today to start improving your skills.
      </div>
      
      <div className="grid grid-cols-3 mt-[35px] gap-15 ml-[10px]">
        <CourseCard />
        <CourseCard />
        <CourseCard />
        <CourseCard />
        <CourseCard />
        <CourseCard />
      </div>

    </div>
  )
}

export default Course
