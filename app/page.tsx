import Category from "@/components/Category";
import Course from "@/components/Course";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Image from "next/image";


export default function Home() {
  return (
    <div className="pb-[50px]">
      <Navbar />
      <Hero />
      <Category />
      <Course />
      {/* <div className="w-[250px] h-[230px] mt-[100px]">
        <Image
       src = '/test1.png'
       alt = 'image'
       width={4000}
       height={4000}
       className="bg-cover w-full h-full"
      />
      </div> */}
      
    </div>
  );
}
