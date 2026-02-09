"use client";

import { addCardItem, updateCardItem } from "@/redux/cardsGroup";
import { setSelectedCardItem, setSelectedDiv } from "@/redux/selectedItem";
import { useAppDispatch, useAppSelector } from "@/redux/store";
import Image from "next/image";

interface Props {
  id: string | number;
}
function ImageTextsCard({ id }: Props) {
  const dispatch = useAppDispatch();

  const dummyData = useAppSelector((state) => state.dummyData);
  const selectedDiv = dummyData.data.find((div) => div.id === id);

  const cards = useAppSelector((state) => state.cards.cards);
  const selectedCard = cards.find((card) => card.id === id);

  const selectedCardId = useAppSelector(
    (state) => state.selectedItem.selectedDiv
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    dispatch(
      addCardItem({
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
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  dispatch(
                    addCardItem({ cardId: selectedCard?.id, type: "Div" })
                  );
                }
              }}
            />
          )) : (
          <div>
           no items
          </div>
        )}
        {/* end textarea */}
      </div>
      {/* <div
        className={`px-4 py-4 bg-rose-50 ${Object.values(
          selectedDiv?.mainDivClasses || ""
        )
          .filter(Boolean)
          .join(" ")}`}
        onClick={() => dispatch(setSelectedDiv({ id }))}
        onKeyUpCapture={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            dispatch(addCardItem({ cardId: selectedCardId, type: "Div" }));
          }
        }}
      >
        <div className="border border-amber-500">
          hi one{" "}
          <input
            onChange={(e) => handleFileChange(e)}
            type="file"
            accept="image/*"
          />
        </div>
        {(selectedCard?.cardItems?.length !== 0 && selectedCard?.containImage === true) ? (
          // show your existence textarea
          <div className="">
            {selectedCard?.cardItems?.map((textAr, id) => (
              <div key={textAr.id}>
                {textAr.type === "Div" && <textarea onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                console.log('hiiiiiiiiiiiiiiiiiiiiiiiiiii')
              }
            }} value={textAr.content} />}
              </div>
            ))}
          </div>
        ) : (
          <textarea
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                dispatch(
                  addCardItem({ cardId: selectedCard?.id, type: "Div" })
                );
              }
            }}
            className="border border-amber-700"
          />
        )}
      </div> */}

      {/* selectedCard?.cardItems?.length > 0 && selectedCard?.containImage === false */}

      {/* {selectedCard?.cardItems?.length === 1 && selectedCard?.cardItems === true} */}

      {/* {selectedCard?.cardItems?.map((cardItem, id) => (
        <div key={cardItem.id}>
          {cardItem.type === "Image" ? (
            // image
            <div
              onClick={(e) => {
                e.stopPropagation();
                dispatch(setSelectedCardItem({ id: cardItem.id }));
              }}
            >
              image
              <button>
                +
                <input type="file" accept="image/*" className="opacity-0" />
              </button>
            </div>
          ) : (
            // end image
            <textarea
              key={id}
              className={` mt-[-13px] resize-none overflow-hidden border outline-0 `} // عايزاها للعرض بس
              onClick={(e) => {
                e.stopPropagation();
                dispatch(setSelectedCardItem({ id: cardItem.id }));
              }}
              rows={1}
              onInput={(e) => {
                const el = e.currentTarget;
                el.style.height = "auto";
                el.style.height = el.scrollHeight + "px";
              }}
              value={cardItem.content}
              onChange={(e) =>
                dispatch(
                  updateCardItem({
                    cardId: selectedCard.id,
                    content: e.target.value,
                    divId: cardItem.id,
                  })
                )
              }
            />
          )}
        </div>
      ))} */}

      {/* end texts */}
    </>
  );
}

export default ImageTextsCard;

// {selectedCard.cardItems.length > 0 && selectedCard.containImage === false}  you have textarea divs in your card

// return (
//     <div
//       className={`px-4 py-4 border border-b-cyan-500 ${Object.values(selectedDiv?.mainDivClasses || "")
//         .filter(Boolean)
//         .join(" ")}`}
//       onClick={() => dispatch(setSelectedDiv({ id }))}
//     >

//       {selectedCard?.cardItems?.length === 0 && (
//         <div className="border ">
//          <div>hi one</div>
//          <div>hi two</div>
//         </div>
//       )}
//       {selectedCard?.cardItems?.map((cardItem, id) => (
//         <div key={cardItem.id}>
//           {cardItem.type === "Image" ? (
//             // image
//             <div
//               onClick={(e) => {
//                 e.stopPropagation();
//                 dispatch(setSelectedCardItem({ id: cardItem.id }));
//               }}
//             >
//               image
//               <button >
//                 +
//                 <input type="file" accept="image/*" className="opacity-0" />
//               </button>
//             </div>
//           ) : (
//             // end image
//             <textarea
//               key={id}
//               className={` mt-[-13px] resize-none overflow-hidden border outline-0 `} // عايزاها للعرض بس
//               onClick={(e) => {
//                 e.stopPropagation();
//                 dispatch(setSelectedCardItem({ id: cardItem.id }));
//               }}
//               rows={1}
//               onInput={(e) => {
//                 const el = e.currentTarget;
//                 el.style.height = "auto";
//                 el.style.height = el.scrollHeight + "px";
//               }}
//               value={cardItem.content}
//               onChange={(e) =>
//                 dispatch(
//                   updateCardItem({
//                     cardId: selectedCard.id,
//                     content: e.target.value,
//                     divId: cardItem.id,
//                   })
//                 )
//               }
//             />
//           )}
//         </div>
//       ))}

//       {/* end texts */}
//     </div>
//   );
