"use client";

import { setSelectedDiv } from "@/redux/dummyData";
import { useAppDispatch, useAppSelector } from "@/redux/store";
import Image from "next/image";

interface Props {
  id: string | number;
}
function PageImageGroup({ id }: Props) {
  const dispatch = useAppDispatch();

  const images = useAppSelector((state) => state.pages.pages)[0].images?.images
  const selectedImageGroup = images?.find((image) => image.id === id);

  return (
    <div onClick={() => dispatch(setSelectedDiv({ id }))} className={`grid grid-cols-2 gap-3 h-[150px] border-4 mb-3`}>
      {selectedImageGroup?.imageItems?.map((imageItem, id) => (
        <div key={imageItem.id} className="w-[120px] h-[120px]">
          <Image 
            src={'/girl2.png'}
            alt="image"
            width={3000}
            height={3000}
            className="w-full h-full object-cover"
            loading="eager"
          />
        </div>
      ))}
    </div>
  );
}

export default PageImageGroup;


{/* <img
            src={imageItem.content || "/hero.png"}
            alt="image"
            className="w-full h-full object-cover"
          /> */}