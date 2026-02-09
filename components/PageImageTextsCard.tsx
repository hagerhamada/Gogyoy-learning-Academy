"use client";

import { addCardItem, setSelectedCardItem, setSelectedDiv, updateCardItem } from "@/redux/pagesState";
// import { addCardItem, updateCardItem } from "@/redux/cardsGroup";
// import { setSelectedCardItem, setSelectedDiv } from "@/redux/selectedItem";
import { useAppDispatch, useAppSelector } from "@/redux/store";
import Image from "next/image";

interface Props {
  id: string | number;
}
function PageImageTextsCard({ id }: Props) {
  const dispatch = useAppDispatch();

  const selectedPageNumber = useAppSelector((state) => state.pages.selectedPage)
  const selectedPageInfo = useAppSelector(state =>state.pages.pages.find(p => p.pageNumber === state.pages.selectedPage));

  // const dummyData = useAppSelector((state) => state.pages.pages)[0].dummyData
  const dummyData = selectedPageInfo?.dummyData
  const selectedDiv = dummyData?.data.find((div) => div.id === id);

  // const cards = useAppSelector((state) => state.pages.pages)[0].cards?.cards
  const cards = selectedPageInfo?.cards?.cards
  const selectedCard = cards?.find((card) => card.id === id);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    dispatch(
      addCardItem({
        pageNumber : selectedPageNumber ,
        cardId: selectedCard?.id,
        type: "Image",
        content: url,
        containImage: true,
      })
    );
  };

  return (
    <>
      <div 
      onClick={() => dispatch(setSelectedDiv({id : selectedCard?.id}))}
      className={`py-[30px] px-[10px] mb-[10px] ${Object.values(selectedDiv?.mainDivClasses || '').filter(Boolean).join(' ')}`}
      >
        {/* image */}
        {selectedCard?.containImage === false ? (
          <div className="border border-amber-500">
            no image
            <input
              onChange={(e) => handleFileChange(e)}
              type="file"
              accept="image/*"
            />
          </div>
        ) : (
          <div className="w-[200px] h-[250px]">
            <Image
              src="/girl2.png"
              alt="image"
              width={4000}
              height={4000}
              className="w-full h-full bg-cover"
              loading="eager"
            />
          </div>
        )}
        {/* end image */}

        {/* textarea */}
        {selectedCard?.cardItems?.length  ?
          selectedCard?.cardItems?.map((textAr, id) => (
            <textarea
              key={textAr.id}
              className="w-1/3 resize-none overflow-hidden outline-0 border"
              rows={1}
              onClick={(e) => {
                e.stopPropagation()
                dispatch(setSelectedCardItem({id : textAr.id}))
              }}
              value={textAr.content}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  dispatch(
                    addCardItem({ pageNumber : selectedPageNumber , cardId: selectedCard?.id, type: "Div" })
                  );
                }
              }}
              onChange={(e) => dispatch(updateCardItem(
                {pageNumber : selectedPageNumber , cardId : selectedCard.id, content : e.target.value , divId : textAr.id }
              ))}
            />
          )) : (
          <div>
           no items
          </div>
        )}
      </div>
    </>
  );
}

export default PageImageTextsCard;
