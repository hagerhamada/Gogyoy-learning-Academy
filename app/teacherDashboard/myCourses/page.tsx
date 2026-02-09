import Image from "next/image"
import Link from "next/link";


const myCourses = [
  {
    id: 1,
    title: "Introduction to JavaScript",
    category: "Programming",
    level: "Beginner",
    students: 120,
    rating: 4.5,
    price: "$19.99",
    status: "Published",
    image : '/courses/4.jpg'
  },
  {
    id: 2,
    title: "Advanced React Techniques",
    category: "Programming",
    level: "Advanced",
    students: 85,
    rating: 4.7,
    price: "$29.99",
    status: "Draft",
    image : '/courses/3.jpg'
  },
  {
    id: 3,
    title: "UI/UX Design Fundamentals",
    category: "Design",
    level: "Beginner",
    students: 200,
    rating: 4.3,
    price: "Free",
    status: "Published",
    image : '/courses/6.jpg'
  },
  {
    id: 4,
    title: "Data Science with Python",
    category: "Data Science",
    level: "Intermediate",
    students: 150,
    rating: 4.6,
    price: "$24.99",
    status: "Published",
    image : '/courses/2.jpg'
  }
];



function page() {
  return (
    <div className="w-[1100px] mx-auto">
      {/* first sec */}
      <div className="flex items-center justify-between w-[90%] mt-[-20px] ">
          {/* header */}
           <div className="flex flex-col gap-2 ">
            <div className="w-[350px] font-semibold tracking-wider text-[30px] selection:text-white selection:bg-[#a52c2d]">
              Instructor Courses
            </div>
            <div className="w-[400px] tracking-wider font-mono text-[11px] opacity-50 selection:text-white selection:bg-[#a52c2d]">
              Browse and manage all the courses you’ve created. Quickly access content, settings, and track each course’s performance.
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

      {/* courses */}
      <div className="flex flex-col gap-[40px] mt-[50px]">
       {myCourses.map((course , id) => (
        <div key={id} className="flex items-center justify-between">
          {/* first sec */}
           <div className="flex gap-5">
             {/* number */}
             <div className="w-[22px] h-[25px] text-[13px] flex items-center justify-center border-white border-2 rounded-full bg-black opacity-60 text-white">{course.id}</div>
             {/* image and title */}
             <div className="flex gap-8">
              <div className="w-[130px] h-[130px] border-2 border-white rounded-md overflow-hidden">
                <Image
                 src= {`${course.image}`}
                 alt = 'image'
                 width={4000}
                 height={4000}
                 className="w-full h-full bg-cover"
                />
              </div>

              <div className="flex flex-col justify-around">
                <div>
                  <div className="text1 font-bold tracking-wider text-[20px] selection:text-white selection:bg-[#a52c2d]">{course.title}</div>
                 <div className="mt-[5px] tracking-wider font-mono text-[13px] opacity-50 selection:text-white selection:bg-[#a52c2d]">{course.category} Category</div>
               </div>

                <Link className="tracking-wider text-[#a52c2d] hover:opacity-100 transition-all duration-300 font-mono text-[11px] opacity-50 selection:text-white selection:bg-[#a52c2d]" href={`/teacherDashboard/myCourses/${course.id}` }>Get more info</Link>
              </div>
             </div>
             {/* end image and title */}
           </div>
          {/* end first sec */}

          {/* second sec */}
          {/* end second sec */}
        </div>
       ))}
      </div>
      {/* end courses */}
    </div>
  )
}

export default page