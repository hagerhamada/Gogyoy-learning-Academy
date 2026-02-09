
interface Props {
  text : string
}

function CategoryCard({text} : Props) {
  return (
    <div className="w-[150px] py-[8px] px-[2px] rounded-br-[13px] text-center rounded-lg bg-[#a52c2d] font-sans hover:opacity-100 transition-all border duration-400 cursor-pointer opacity-65 text-white tracking-wider text-[15px]">
      {text} courses
    </div>
  )
}

export default CategoryCard
