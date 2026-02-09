"use client";

import { setSelectedDiv } from "@/redux/dummyData";
import { useAppDispatch, useAppSelector } from "@/redux/store";
import Image from "next/image";

interface Props {
  id: string | number;
}
function ImageGroup({ id }: Props) {
  const dispatch = useAppDispatch();

  const images = useAppSelector((state) => state.images.images);
  const selectedImageGroup = images.find((image) => image.id === id);

  return (
    <div onClick={() => dispatch(setSelectedDiv({ id }))} className={`grid grid-cols-2 gap-3 w-[120px] h-[150px] border-4 mb-3`}>
      {selectedImageGroup?.imageItems?.map((imageItem, id) => (
        <div key={imageItem.id}>
          <img
            src={imageItem.content || "/hero.png"}
            alt="image"
            className="w-full h-full object-cover"
          />
        </div>
      ))}
    </div>
  );
}

export default ImageGroup;
