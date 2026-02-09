"use client";

import PageImageGroup from "@/components/PageImageGroup";
import PageImageTextsCard from "@/components/PageImageTextsCard";
import PageList from "@/components/PageList";
import PageTextEditorSidebar from "@/components/PageTextEditorSidebar";
import { addDiv,setSelectedDiv, updateDiv } from "@/redux/pagesState";
import { useAppDispatch, useAppSelector } from "@/redux/store";
import Image from "next/image";
import { useEffect, useRef} from "react";

function Page() {
  const dispatch = useAppDispatch();
  const allPages = useAppSelector((state) => state.pages)
  const selectedPageNumber = useAppSelector((state) => state.pages.selectedPage)
  const selectedPageInfo = useAppSelector(state =>state.pages.pages.find(p => p.pageNumber === state.pages.selectedPage));

  const selectedDiv = useAppSelector((state) => state.pages.SelectedItem.selectedDiv);
  const selectedListItem = useAppSelector((state) => state.pages.SelectedItem.selectedListItem)
  const selectedItems = useAppSelector((state) => state.pages.SelectedItem);
  
  // ref
  const textareaRefs = useRef<Record<string, HTMLTextAreaElement | null>>({});

  useEffect(() => {
    if (!selectedDiv) return;

    const el = textareaRefs.current[selectedDiv];
    if (el) {
      el.style.height = "auto";
      el.style.height = el.scrollHeight + "px";
    }
  }, [selectedPageInfo?.dummyData?.data, selectedDiv]);

  //ref

  useEffect(() => {
    console.log("selectedItems", selectedItems);
    console.log("selectedDiv", selectedDiv);
    console.log('selectedPageNumber' , selectedPageNumber)
    console.log("selectedListItem", selectedListItem);
    console.log('all Pages' , allPages)
    console.log('selectedPageInfo' , selectedPageInfo)
  });

  return (
    <div className="w-[1300px] mx-auto">
      {/* first sec */}
      <div className="flex items-center justify-between w-[90%] mt-[-20px] ">
        {/* header */}
        <div className="flex flex-col gap-2 ">
          <div
            onClick={() => localStorage.clear()}
            className="w-[350px] font-semibold tracking-wider text-[30px] selection:text-white selection:bg-[#a52c2d]"
          >
            Instructor Courses
          </div>
          <div
            onClick={() => localStorage.clear()}
            className="w-[400px] tracking-wider font-mono text-[11px] opacity-50 selection:text-white selection:bg-[#a52c2d]"
          >
            Browse and manage all the courses you’ve created. Quickly access
            content, settings, and track each course’s performance.
          </div>
        </div>
        {/* end header */}

        {/* image */}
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
        {/* end image */}
      </div>
      {/* end first sec */}

      <div className="h-[1.7px] w-full bg-black opacity-50" />

      <div className="flex gap-[40px] items-start justify-between mt-[20px] px-9">
        {/* sidebar */}
        <PageTextEditorSidebar />
        {/* end sidebar */}

        {/* text editor */}
        
 <div className="w-[700px] border-2 rounded-md min-h-[450px] p-2">
          {selectedPageInfo?.dummyData?.data.map((div, id) => (
            <div key={div.id}>
              {div.header === "List" ? (
                <PageList id={div.id} /> // id = listId
              ) : div.header === "Image" ? (
                <div
                  onClick={() => dispatch(setSelectedDiv({ id: div.id }))}
                  className={`w-[120px] h-[150px] overflow-hidden bg-amber-400 ${Object.values(div.classes).filter(Boolean).join(' ')}`}
                >
                  {/* <img
                    src={div.content || "/hero.png"}
                    alt="image"
                    className="w-full h-full object-cover"
                  /> */}
                  <Image 
                   src={'/hero.png'}
                   alt="image"
                   width={4000}
                   height={4000}
                   className="w-full h-full object-cover"
                   loading="eager"
                  />
                </div>
              ) : div.header === "Image-group" ? (
                <PageImageGroup id={div.id} />
              ) :
              div.header === "Card" ? (
                <PageImageTextsCard id={div.id} />
              ): div.header === 'Line' ? (
                <div className="w-full bg-black h-px my-5" />
              ) :(
                <textarea
                  key={id}
                  className={` ${Object.values(div.classes)
                    .filter(Boolean)
                    .join(
                      " "
                    )} w-full resize-none overflow-hidden outline-0 border`}
                  rows={1}
                  ref={(el) => (textareaRefs.current[div.id] = el)}
                  onInput={(e) => {
                    const el = e.currentTarget;
                    el.style.height = "auto";
                    el.style.height = el.scrollHeight + "px";
                  }}
                  onClick={() => dispatch(setSelectedDiv({ id: div.id }))}
                  value={div.content}
                  onChange={(e) =>
                    dispatch(updateDiv({ pageNumber : selectedPageNumber , id: div.id, content: e.target.value }))
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      dispatch(addDiv({ pageNumber : selectedPageNumber , header: "Text" }));
                    }
                  }}
                />
              )}
            </div>
          ))}
        </div> 
        {/* end texteditor */}
      </div>
    </div>
  );
}

export default Page;





//---------------------------------------------------- {text editor}
