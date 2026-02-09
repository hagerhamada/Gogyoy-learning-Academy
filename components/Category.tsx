import CategoryCard from "./CategoryCard"

const cateArr = ['Arabic' , 'English' , 'History' , 'Math' , 'Science' ]

function Category() {
  return (
    <div className="mt-[80px] w-[1300px] mx-auto">
      <div className="font-bold tracking-wider font-stretch-90% text-[35px] mask-t-from-50% mask-t-to-100% ">
        Top Categories :
      </div>

        <div className="h-[1.2px] w-[290px] bg-black my-[8px] ml-[5px] opacity-50" />

      <div className="text-[16px] ml-[6px] w-[1000px] mt-[17px] font-light font-serif tracking-wide opacity-60 selection:bg-[#a52c2c] selection:text-white ">
        Browse the main subjects on the platform and discover a variety of topics to explore, so you can find what truly interests you and start your learning journey today.
      </div>

      <div className="grid grid-cols-4 mt-[35px] gap-7 ml-[10px]">
        {cateArr.map((cate , id) => (
          <div key={id}>
           <CategoryCard text={cate} />
          </div>
        ))}
      </div>

      <div className=" flex flex-col gap-[3px] items-center justify-center my-[80px]">
        <div className="h-[1.7px] w-[700px] bg-black opacity-50" />
        <div className="h-[1.5px] w-[650px] bg-black opacity-50" />
      </div>
    </div>
  )
}

export default Category
