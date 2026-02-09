"use client";

// import { addListItem, updateListItem } from "@/redux/lists";
import { addListItem, Page, setSelectedDiv, setSelectedListItem, updateListItem } from "@/redux/pagesState";
// import { setSelectedDiv, setSelectedListItem } from "@/redux/selectedItem";
import { useAppDispatch, useAppSelector } from "@/redux/store";
import { useEffect, useRef, useState } from "react";

interface Props {
  id: string | number;
}
function PageList({ id }: Props) {
  const dispatch = useAppDispatch();

  const allPages = useAppSelector((state) => state.pages)
  const selectedPageNumber = useAppSelector((state) => state.pages.selectedPage)
  const selectedPageInfo = useAppSelector(state =>
  state.pages.pages.find(p => p.pageNumber === state.pages.selectedPage)
);

  // const lists = useAppSelector((state) => state.pages.pages)[0].lists?.lists
  const lists = selectedPageInfo?.lists?.lists
  // const dummyData = useAppSelector((state) => state.pages.pages)[0].dummyData
  const dummyData = selectedPageInfo?.dummyData
  const selectedDiv = dummyData?.data.find((div) => div.id === id);
  const selectedList = lists?.find((list) => list.id === id);
  const selectedListItem = useAppSelector((state) => state.pages.SelectedItem.selectedListItem)


  // ref
    const textareaRefs = useRef<Record<string, HTMLTextAreaElement | null>>({});
  
    useEffect(() => {
      if (!selectedListItem) return;
  
      const el = textareaRefs.current[selectedListItem];
      if (el) {
        el.style.height = "auto";
        el.style.height = el.scrollHeight + "px";
      }
    }, [lists, selectedListItem]);
  
    //ref


  return (
    <div className={`w-full ${Object.values(selectedDiv?.mainDivClasses || '').filter(Boolean).join(' ')}`}>
      <div
        className={`py-4 ${Object.values(
          selectedDiv?.classes || ""
        )
          .filter(Boolean)
          .join(" ")}`}
        onClick={() => dispatch(setSelectedDiv({ id }))}
      >
        {selectedList?.listItems?.map((listItem, id) => (
          <textarea
            key={id}
            className={` mt-[-13px] resize-none overflow-hidden border outline-0 `} // عايزاها للعرض بس 
            onClick={(e) => {
              e.stopPropagation();
              dispatch(setSelectedListItem({ id: listItem.id }));
            }}
            rows={1}
            ref={(el) => (textareaRefs.current[listItem.id || 1] = el)}
            onInput={(e) => {
              const el = e.currentTarget;
              el.style.height = "auto";
              el.style.height = el.scrollHeight + "px";
            }}
            value={listItem.content}
            onChange={(e) =>
              dispatch(
                updateListItem({
                  pageNumber :  selectedPageNumber ,
                  listId: selectedList.id,
                  content: e.target.value,
                  divId: listItem.id,
                })
              )
            }
            onKeyDown={(e) => {
              if (e.key === "Enter" && e.shiftKey) {
                e.preventDefault();

                dispatch(addListItem({pageNumber : selectedPageNumber , listId: selectedList.id }));
              }
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default PageList;
