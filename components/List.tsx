"use client";

import { addListItem, updateListItem } from "@/redux/lists";
import { setSelectedDiv, setSelectedListItem } from "@/redux/selectedItem";
import { useAppDispatch, useAppSelector } from "@/redux/store";
import { useEffect, useRef } from "react";

interface Props {
  id: string | number;
}
function List({ id }: Props) {
  const dispatch = useAppDispatch();

  const lists = useAppSelector((state) => state.lists.lists);
  const dummyData = useAppSelector((state) => state.dummyData);
  const selectedDiv = dummyData.data.find((div) => div.id === id);
  const selectedList = lists.find((list) => list.id === id);
  const selectedListItem = useAppSelector((state) => state.selectedItem.selectedListItem)
  const classesValueArr = Object.values(selectedDiv?.classes || '')

  console.log('listArrClass' , classesValueArr)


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
                  listId: selectedList.id,
                  content: e.target.value,
                  divId: listItem.id,
                })
              )
            }
            onKeyDown={(e) => {
              if (e.key === "Enter" && e.shiftKey) {
                e.preventDefault();

                dispatch(addListItem({ listId: selectedList.id }));
              }
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default List;
