"use client";

import { PiTextHBold } from "react-icons/pi";
import { MdOutlineTextFields } from "react-icons/md";
import { MdOutlineImage } from "react-icons/md";
import { IoImagesOutline } from "react-icons/io5";
import { CiViewList } from "react-icons/ci";
import { TfiLayoutLineSolid } from "react-icons/tfi";
import { useAppDispatch, useAppSelector } from "@/redux/store";
import { useEffect, useState } from "react";
import { AiFillAppstore, AiFillFileText, AiFillIdcard, AiFillRead, AiFillSwitcher, AiFillWechat, AiOutlineAndroid, AiOutlineTable } from "react-icons/ai";
import { addCardDiv, addDiv, addImageGroupDiv, addImageItem, addListDiv, addPage, clearPage, Page, setSelectedFirstSideItem, updateDiv } from "@/redux/pagesState";
import { FaSearchengin } from "react-icons/fa6";
import { IoMdMenu } from "react-icons/io";
import { FaUser } from "react-icons/fa";
import { FaPersonFalling } from "react-icons/fa6";
import { BiCategoryAlt } from "react-icons/bi";
import { IoMdPricetags } from "react-icons/io";


const firstSideItems = [
  {
    id: 1,
    header: "Header",
    position : 'top',
    icon: <AiFillIdcard />,
  },
  {
    id: 2,
    header: "Text",
    position : 'top',
    icon: <AiFillSwitcher />,
  },
  {
    id: 3,
    header: "Image",
    position : 'top',
    icon: <MdOutlineImage />,
  },
  {
    id: 4,
    header: "Image-group",
    position : 'top',
    icon: <IoImagesOutline />,
  },
  {
    id: 5,
    header: "List",
    position : 'top',
    icon: <CiViewList />,
  },
  {
    id: 6,
    header: "Line",
    position : 'top',
    icon: <TfiLayoutLineSolid />,
  },
  {
    id: 7,
    header: "Card-group",
    position : 'top',
    icon: <AiFillAppstore />,
  },

  {
    id: 8,
    header: "Add Page",
    position : 'bottom',
    icon: <IoMdPricetags />,
  },
  {
    id: 9,
    header: "Clear Page",
    position : 'bottom',
    icon: <FaPersonFalling />,
  },
  {
    id: 10,
    header: "Preview",
    position : 'bottom',
    icon: <IoMdMenu />,
  },
];

function PageTextEditorSidebar() {
  const selectedPageNumber = useAppSelector((state) => state.pages.selectedPage)
  const [selectedPageInfo , setSelectedPageInfo] = useState<Page>()

  const selectedSecondSideItem = useAppSelector((state) => state.pages.SelectedItem.selectedSecondSideItem);
  // const dummyData = useAppSelector((state) => state.pages.pages)[0].dummyData?.data
  const dummyData = selectedPageInfo?.dummyData?.data
  const selectedDiv = useAppSelector((state) => state.pages.SelectedItem.selectedDiv);
  const selectedListItem = useAppSelector((state) => state.pages.SelectedItem.selectedListItem);
  const selectedCardItem = useAppSelector((state) => state.pages.SelectedItem.selectedCardItem)

  const dispatch = useAppDispatch();


  const secondSideItems = [
    // ================= Header =================
    {
      id: 1,
      header: "Header properties",
      match: "Header",
      items: [
        {
          id: 1,
          header: "Header Size",
          values: [
            {
              text: "size small",
              function: () => {
                dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { textSize: "text-[12px]" },
                  })
                );
              },
            },
            {
              text: "size medium",
              function: () => {
                dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { textSize: "text-[20px]" },
                  })
                );
              },
            },
            {
              text: "size large",
              function: () => {
                dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { textSize: "text-[25px]" },
                  })
                );
              },
            },
            {
              text: "size extra-large",
              function: () => {
                dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { textSize: "text-[34px]" },
                  })
                );
              },
            },
          ],
        },
        {
          id: 2,
          header: "Header Style",
          values: [
            {
              text: "text normal",
              function: () => {
                dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { textStyle: "font-light" },
                  })
                );
              },
            },
            {
              text: "text wide",
              function: () => {
                dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { textStyle: "tracking-wide" },
                  })
                );
              },
            },
            {
              text: "text wider",
              function: () => {
                dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { textStyle: "tracking-wider" },
                  })
                );
              },
            },
            {
              text: "text closer",
              function: () => {
                dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { textStyle: "tracking-tighter" },
                  })
                );
              },
            },
            {
              text: "text collapse",
              function: () => {
                dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { textStyle: "line-clamp-2 collapse" },
                  })
                );
              },
            },
            {
              text: "text bold",
              function: () => {
                dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { textStyle: "font-bold" },
                  })
                );
              },
            },
          ],
        },
        {
          id: 3,
          header: "Header Color",
          values: [
            { text: "text red", function: () => {
              dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { textColor: "text-red-500" },
                  })
                );
            } },
            { text: "text green", function: () => {
              dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { textColor: "text-green-500" },
                  })
                );
            } },
            { text: "text blue", function: () => {
              dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { textColor: "text-blue-500" },
                  })
                );
            } },
            { text: "text black", function: () => {
              dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { textColor: "text-black" },
                  })
                );
            } },
            { text: "text rose", function: () => {
              dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { textColor: "text-rose-500" },
                  })
                );
            } },
            { text: "text gray", function: () => {
              dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { textColor: "text-gray-500" },
                  })
                );
            } },
          ],
        },
      ],
    },

    // ================= Text =================
    {
      id: 2,
      header: "Text properties",
      match: "Text",
      items: [
        {
          id: 1,
          header: "Text Size",
          values: [
            {
              text: "size small",
              function: () => {
                dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { textSize: "text-[10px]" },
                  })
                );
              },
            },
            {
              text: "size medium",
              function: () => {
                dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { textSize: "text-[15px]" },
                  })
                );
              },
            },
            {
              text: "size large",
              function: () => {
                dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { textSize: "text-[20px]" },
                  })
                );
              },
            },
            {
              text: "size extra-large",
              function: () => {
                dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { textSize: "text-[30px]" },
                  })
                );
              },
            },
          ],
        },
        {
          id: 2,
          header: "Text Style",
          values: [
            {
              text: "text normal",
              function: () => {
                dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { textStyle: "font-light" },
                  })
                );
              },
            },
            {
              text: "text wide",
              function: () => {
                dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { textStyle: "tracking-wide" },
                  })
                );
              },
            },
            {
              text: "text wider",
              function: () => {
                dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { textStyle: "tracking-wider" },
                  })
                );
              },
            },
            {
              text: "text closer",
              function: () => {
                dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { textStyle: "tracking-tighter" },
                  })
                );
              },
            },
            {
              text: "text collapse",
              function: () => {
                dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { textStyle: "line-clamp-2 collapse" },
                  })
                );
              },
            },
            {
              text: "text bold",
              function: () => {
                dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { textStyle: "font-bold" },
                  })
                );
              },
            },
          ],
        },
        {
          id: 3,
          header: "Text Color",
          values: [
            { text: "text red", function: () => {
              dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { textColor: "text-red-500" },
                  })
                );
            } },
            { text: "text green", function: () => {
              dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { textColor: "text-green-500" },
                  })
                );
            } },
            { text: "text blue", function: () => {
              dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { textColor: "text-blue-500" },
                  })
                );
            } },
            { text: "text black", function: () => {
              dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { textColor: "text-black" },
                  })
                );
            } },
            { text: "text rose", function: () => {
              dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { textColor: "text-rose-500" },
                  })
                );
            } },
            { text: "text gray", function: () => {
              dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { textColor: "text-gray-500" },
                  })
                );
            } },
          ],
        },
      ],
    },

    // ================= Image =================
    {
      id: 3,
      header: "Image properties",
      match: "Image",
      items: [
        {
          id: 1,
          header: "Image Width",
          values: [
            { text: "width small", function: () => {dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { imageWidth: "w-[300px]" },
                  })
                );} },
            { text: "width medium", function: () => {
              dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { imageWidth: "w-[420px]" },
                  })
                )
            } },
            { text: "width large", function: () => {
              dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { imageWidth: "w-[600px]" },
                  })
                )
            } },
            { text: "width full", function: () => {
              dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { imageWidth: "w-full" },
                  })
                )
            } },
          ],
        },
        {
          id: 2,
          header: "Image Height",
          values: [
            { text: "height small", function: () => {
              dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { imageHeight: "h-[300px]" },
                  })
                )
            } },
            { text: "height medium", function: () => {
              dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { imageHeight: "h-[620px]" },
                  })
                )
            } },
            { text: "height large", function: () => {
              dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { imageHeight: "h-full" },
                  })
                )
            } },
          ],
        },
        {
          id: 3,
          header: "Image Round",
          values: [
            { text: "rounded full", function: () => {
              dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { imageRound: "rounded-full" },
                  })
                )
            } },
            { text: "rounded large", function: () => {
              dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { imageRound: "rounded-lg" },
                  })
                )
            } },
            { text: "rounded left", function: () => {
              dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { imageRound: "rounded-l-lg" },
                  })
                )
            } },
            { text: "rounded right", function: () => {
              dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { imageRound: "rounded-r-lg" },
                  })
                )
            } },
            { text: "rounded top-right", function: () => {
              dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { imageRound: "rounded-tr-lg" },
                  })
                )
            } },
            { text: "rounded bottom-right", function: () => {
              dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { imageRound: "rounded-br-lg" },
                  })
                )
            } },
          ],
        },
        {
          id: 4,
          header: "Image Border",
          values: [
            { text: "border full", function: () => {
              dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { imageRound: "border border-full" },
                  })
                )
            } },
            { text: "border left", function: () => {
              dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { imageRound: "border-l" },
                  })
                )
            } },
            { text: "border right", function: () => {
              dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { imageRound: "border-r" },
                  })
                )
            } },
            { text: "border top", function: () => {
              dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { imageRound: "border-t" },
                  })
                )
            } },
            { text: "border bottom", function: () => {
              dispatch(
                  updateDiv({
                    pageNumber : selectedPageNumber ,
                    id: selectedDiv,
                    classes: { imageRound: "border-b" },
                  })
                )
            } },
          ],
        },
      ],
    },

    // ================= Image-group =================
    {
      id: 4,
      header: "Image-group properties",
      match: "Image",
      items: [
        {
          id: 1,
          header: "Image Width",
          values: [
            { text: "width small", function: () => {} },
            { text: "width medium", function: () => {} },
            { text: "width large", function: () => {} },
            { text: "width full", function: () => {} },
          ],
        },
        {
          id: 2,
          header: "Image Height",
          values: [
            { text: "height small", function: () => {} },
            { text: "height medium", function: () => {} },
            { text: "height large", function: () => {} },
          ],
        },
        {
          id: 3,
          header: "Image Round",
          values: [
            { text: "rounded full", function: () => {} },
            { text: "rounded left", function: () => {} },
            { text: "rounded right", function: () => {} },
            { text: "rounded top", function: () => {} },
            { text: "rounded bottom", function: () => {} },
          ],
        },
        {
          id: 4,
          header: "Image Border",
          values: [
            { text: "border full", function: () => {} },
            { text: "border left", function: () => {} },
            { text: "border right", function: () => {} },
            { text: "border top", function: () => {} },
            { text: "border bottom", function: () => {} },
          ],
        },
      ],
    },

    // ================= List =================
    {
      id: 5,
      header: "List properties",
      match: "List",
      items: [
        {
          id: 1,
          header: "List Style",
          values: [
            { text: "pointed list", function: () => {} },
            { text: "numbered list", function: () => {} },
            { text: "none", function: () => {} },
          ],
        },
        {
          id: 2,
          header: "List Spacing",
          values: [
            { text: "tight spacing-y", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listSpacing : 'flex flex-col gap-[12px]'}
              }))
            } },
            { text: "normal spacing-y", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv,  
                classes : {listSpacing : 'flex flex-col gap-[20px]'}
              }))
            } },
            { text: "wide spacing-y", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv,  
                classes : {listSpacing : 'flex flex-col gap-[30px]'}
              }))
            } },
            { text: "tight spacing-x", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv,  
                classes : {listSpacing : 'flex items-center gap-[12px]'}
              }))
            } },
            { text: "normal spacing-x", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listSpacing : 'flex items-center gap-[20px]'}
              }))
            } },
            { text: "wide spacing-x", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listSpacing : 'flex items-center gap-[30px]'}
              }))
            } },
          ],
        },
        {
          id: 3,
          header: "List Position",
          values: [
            { text: "align left", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                mainClasses : {listPosition: 'w-full flex items-start'}
              }))
            } },
            { text: "align center", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                mainClasses : {listPosition : 'w-full flex items-center justify-center'}
              }))
            } },
            { text: "align right", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                mainClasses : {listPosition : 'w-full flex items-end justify-end'}
              }))
            } },
          ],
        },
        {
          id: 4,
          header: "List Text Size",
          values: [
            { text: "small", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listTextSize : 'text-[12px]'}
              }))
            } },
            { text: "medium", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listTextSize : 'text-[20px]'}
              }))
            } },
            { text: "large", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listTextSize : 'text-[30px]'}
              }))
            } },
            { text: "extra-large", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listTextSize : 'text-[35px]'}
              }))
            } },
          ],
        },
        {
          id: 5,
          header: "List Color",
          values: [
            { text: "bg black", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listBackGroundColor : 'bg-black'}
              }))
            } },
            { text: "bg gray", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listBackGroundColor : 'bg-gray-700'}
              }))
            } },
            { text: "bg blue", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listBackGroundColor : 'bg-blue-500'}
              }))
            } },
            { text: "bg red", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listBackGroundColor : 'bg-rose-600'}
              }))
            } },
            { text: "bg transparent", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listBackGroundColor : 'bg-transparent'}
              }))
            } },
          ],
        },
        {
          id: 6,
          header: "List Font Type",
          values: [
            { text: "san serif", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listFontType : 'font-sans'}
              }))
            } },
            { text: "mono", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listFontType : 'font-mono'}
              }))
            } },
            { text: "serif", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listFontType : 'font-serif'}
              }))
            } },
            { text: "normal", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listFontType : 'font-normal'}
              }))
            } },
          ],
        },
        {
          id: 7,
          header: "List Font Color",
          values: [
            { text: "text black", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listTextColor : 'text-black'}
              }))
            } },
            { text: "text gray", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listTextColor : 'text-gray-700'}
              }))
            } },
            { text: "text blue", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listTextColor : 'text-blue-500'}
              }))
            } },
            { text: "text red", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listTextColor : 'text-rose-600'}
              }))
            } },
          ],
        },
        {
          id: 8,
          header: "List Width",
          values: [
            { text: "width small", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listWidth : 'w-[300px]'}
              }))
            } },
            { text: "width medium", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listWidth : 'w-[420px]'}
              }))
            } },
            { text: "width large", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listWidth : 'w-[600px]'}
              }))
            } },
            { text: "width full", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listWidth : 'w-full'}
              }))
            } },
          ],
        },
        {
          id: 9,
          header: "List Border",
          values: [
            { text: "full border", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listHeight : 'border'}
              }))
            } },
            { text: "border left", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listHeight : 'border-l'}
              }))
            } },
            { text: "border right", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listHeight : 'border-r'}
              }))
            } },
            { text: "border top", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listHeight : 'border-t'}
              }))
            } },
            { text: "border bottom", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listHeight : 'border-b'}
              }))
            } },
          ],
        },
        {
          id: 10,
          header: "List Rounded",
          values: [
            { text: "full rounded", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listRounded : 'rounded-xl'}
              }))
            } },
            { text: "rounded large", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listRounded : 'rounded-lg'}
              }))
            } },
            { text: "rounded meduim", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listRounded : 'rounded-md'}
              }))
            } },
            { text: "rounded-sm", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                classes : {listRounded : 'rounded-sm'}
              }))
            } },
          ],
        },
      ],
    },

    // ================= Line =================
    {
      id: 6,
      header: "Text properties",
      match: "Text",
      items: [
        {
          id: 1,
          header: "Text Size",
          values: [
            {
              text: "size small",
              function: () => {
                dispatch(
                  updateDiv({
                    id: selectedDiv,
                    classes: { textSize: "text-[10px]" },
                  })
                );
              },
            },
            {
              text: "size medium",
              function: () => {
                dispatch(
                  updateDiv({
                    id: selectedDiv,
                    classes: { textSize: "text-[15px]" },
                  })
                );
              },
            },
            {
              text: "size large",
              function: () => {
                dispatch(
                  updateDiv({
                    id: selectedDiv,
                    classes: { textSize: "text-[20px]" },
                  })
                );
              },
            },
            {
              text: "size extra-large",
              function: () => {
                dispatch(
                  updateDiv({
                    id: selectedDiv,
                    classes: { textSize: "text-[30px]" },
                  })
                );
              },
            },
          ],
        },
        {
          id: 2,
          header: "Text Style",
          values: [
            {
              text: "text normal",
              function: () => {
                dispatch(
                  updateDiv({
                    id: selectedDiv,
                    classes: { textStyle: "font-light" },
                  })
                );
              },
            },
            {
              text: "text wide",
              function: () => {
                dispatch(
                  updateDiv({
                    id: selectedDiv,
                    classes: { textStyle: "tracking-wide" },
                  })
                );
              },
            },
            {
              text: "text wider",
              function: () => {
                dispatch(
                  updateDiv({
                    id: selectedDiv,
                    classes: { textStyle: "tracking-wider" },
                  })
                );
              },
            },
            {
              text: "text closer",
              function: () => {
                dispatch(
                  updateDiv({
                    id: selectedDiv,
                    classes: { textStyle: "tracking-tighter" },
                  })
                );
              },
            },
            {
              text: "text collapse",
              function: () => {
                dispatch(
                  updateDiv({
                    id: selectedDiv,
                    classes: { textStyle: "line-clamp-2 collapse" },
                  })
                );
              },
            },
            {
              text: "text bold",
              function: () => {
                dispatch(
                  updateDiv({
                    id: selectedDiv,
                    classes: { textStyle: "font-bold" },
                  })
                );
              },
            },
          ],
        },
        {
          id: 3,
          header: "Text Color",
          values: [
            { text: "text red", function: () => {
              dispatch(
                  updateDiv({
                    id: selectedDiv,
                    classes: { textColor: "text-red-500" },
                  })
                );
            } },
            { text: "text green", function: () => {
              dispatch(
                  updateDiv({
                    id: selectedDiv,
                    classes: { textColor: "text-green-500" },
                  })
                );
            } },
            { text: "text blue", function: () => {
              dispatch(
                  updateDiv({
                    id: selectedDiv,
                    classes: { textColor: "text-blue-500" },
                  })
                );
            } },
            { text: "text black", function: () => {
              dispatch(
                  updateDiv({
                    id: selectedDiv,
                    classes: { textColor: "text-black" },
                  })
                );
            } },
            { text: "text rose", function: () => {
              dispatch(
                  updateDiv({
                    id: selectedDiv,
                    classes: { textColor: "text-rose-500" },
                  })
                );
            } },
            { text: "text gray", function: () => {
              dispatch(
                  updateDiv({
                    id: selectedDiv,
                    classes: { textColor: "text-gray-500" },
                  })
                );
            } },
          ],
        },
      ],
    },


    // ================= Card =================
    {
      id: 7,
      header: "Card properties",
      match: "Card",
      items: [
        {
          id: 1,
          header: "Card Width",
          values: [
            { text: "width small", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                mainClasses  : {cardWidth: 'w-1/4'}
              }))
            } },
            { text: "width medium", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                mainClasses  : {cardWidth: 'w-2/4'}
              }))
            } },
            { text: "width large", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                mainClasses  : {cardWidth: 'w-3/4'}
              }))
            } },
            { text: "width full", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                mainClasses  : {cardWidth: 'w-full'}
              }))
            } },
          ],
        },
        {
          id: 2,
          header: "Elements Spacing",
          values: [
            { text: "tight spacing-y", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                keepOldClasses : true ,
                mainClasses : {cardFlexType : 'flex flex-col' ,cardItemGap : 'gap-[50px]'}
              }))
            } },
            { text: "normal spacing-y", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                keepOldClasses : true ,
                mainClasses : {cardFlexType : 'flex flex-col' ,cardItemGap : 'gap-[100px]'}
              }))
            } },
            { text: "wide spacing-y", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                keepOldClasses : true ,
                mainClasses : {cardFlexType : 'flex flex-col' ,cardItemGap : 'gap-[150px]'}
              }))
            } },

            { text: "tight spacing-x", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                keepOldClasses : true ,
                mainClasses : {cardFlexType : 'flex' ,cardItemGap : 'gap-[50px]'}
              }))
            } },

            { text: "normal spacing-x", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                keepOldClasses : true ,
                mainClasses : {cardFlexType : 'flex' ,cardItemGap : 'gap-[100px]'}
              }))
            } },


            { text: "wide spacing-x", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                keepOldClasses : true ,
                mainClasses : {cardFlexType : 'flex' ,cardItemGap : 'gap-[150px]'}
              }))
            } },
          ],
        },
        {
          id: 3,
          header: "Card Position",
          values: [
            { text: "align left", function: () => {
              const selectedDivObject = dummyData?.find((data) => data.id === selectedDiv)
              let itemsDistribution = ''
              let cardFlexType = ''

              if(selectedDivObject){
                const selectedDivObgClasses = selectedDivObject.mainDivClasses
                if(selectedDivObgClasses){
                  const flextype = selectedDivObgClasses?.cardFlexType
                  if(flextype.split(' ')[1] === 'flex-col'){
                   itemsDistribution = 'items-start'
                   cardFlexType = 'flex flex-col'
                  }else {
                   itemsDistribution = 'justify-start'
                   cardFlexType = 'flex'
                  }
                }
              }
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv,  
                keepOldClasses : true ,
                mainClasses : {cardFlexType ,itemsDistribution}
              }))
            } },


            { text: "align center", function: () => {
              const selectedDivObject = dummyData?.find((data) => data.id === selectedDiv)
              let itemsDistribution = ''
              let cardFlexType = ''

              if(selectedDivObject){
                const selectedDivObgClasses = selectedDivObject.mainDivClasses
                if(selectedDivObgClasses){
                  const flextype = selectedDivObgClasses?.cardFlexType
                  if(flextype.split(' ')[1] === 'flex-col'){
                   itemsDistribution = 'items-center'
                   cardFlexType = 'flex flex-col'
                  }else {
                   itemsDistribution = 'justify-center'
                   cardFlexType = 'flex'
                  }
                }
              }
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv,
                keepOldClasses : true ,
                mainClasses : {cardFlexType,itemsDistribution }
              }))
            } },


            { text: "align right", function: () => {
              const selectedDivObject = dummyData?.find((data) => data.id === selectedDiv)
              let itemsDistribution = ''
              let cardFlexType = ''

              if(selectedDivObject){
                const selectedDivObgClasses = selectedDivObject.mainDivClasses
                if(selectedDivObgClasses){
                  const flextype = selectedDivObgClasses?.cardFlexType
                  if(flextype.split(' ')[1] === 'flex-col'){
                   itemsDistribution = 'items-end'
                   cardFlexType = 'flex flex-col'
                  }else {
                   itemsDistribution = ' justify-end'
                   cardFlexType = 'flex'
                  }
                }
              }
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv,
                keepOldClasses : true ,
                mainClasses : {cardFlexType,itemsDistribution }
              }))
            } },
          ],
        },
        {
          id: 4,
          header: "Card Text Size",
          values: [
            { text: "small", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                mainClasses : {cardTextSize: 'text-[20px]'}
              }))
            } },
            { text: "medium", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                mainClasses :  {cardTextSize : 'text-[25px]'}
              }))
            } },
            { text: "large", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                mainClasses :  {cardTextSize: 'text-[30px]'}
              }))
            } },
            { text: "extra-large", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                mainClasses :  {cardTextSize: 'text-[40px]'}
              }))
            } },
          ],
        },
        {
          id: 5,
          header: "Card Color",
          values: [
            { text: "bg black", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
              mainClasses : {cardBackGroundColor : 'bg-black'}
              }))
            } },
            { text: "bg gray", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
              mainClasses : {cardBackGroundColor : 'bg-gray-700'}
              }))
            } },
            { text: "bg blue", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
              mainClasses : {cardBackGroundColor : 'bg-blue-500'}
              }))
            } },
            { text: "bg red", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
              mainClasses : {cardBackGroundColor : 'bg-rose-600'}
              }))
            } },
            { text: "bg transparent", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                mainClasses: {cardBackGroundColor : 'bg-transparent'}
              }))
            } },
          ],
        },
        {
          id: 6,
          header: "Card Font Type",
          values: [
            { text: "san serif", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                mainClasses : {cardFontType : 'font-sans'}
              }))
            } },
            { text: "mono", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                mainClasses : {cardFontType : 'font-mono'}
              }))
            } },
            { text: "serif", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                mainClasses : {cardFontType : 'font-serif'}
              }))
            } },
            { text: "normal", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                mainClasses : {cardFontType : 'font-normal'}
              }))
            } },
          ],
        },
        {
          id: 7,
          header: "Card Font Color",
          values: [
            { text: "text black", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                mainClasses : {cardTextColor : 'text-black'}
              }))
            } },
            { text: "text gray", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                mainClasses : {cardTextColor : 'text-gray-700'}
              }))
            } },
            { text: "text blue", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                mainClasses : {cardTextColor : 'text-blue-500'}
              }))
            } },
            { text: "text red", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                mainClasses : {cardTextColor : 'text-rose-600'}
              }))
            } },
          ],
        },
        {
          id: 8,
          header: "Card Border",
          values: [
            { text: "full border", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                mainClasses : {cardBorder : 'border'}
              }))
            } },
            { text: "border left", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                mainClasses : {cardBorder : 'border-l'}
              }))
            } },
            { text: "border right", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                mainClasses : {cardBorder : 'border-r'}
              }))
            } },
            { text: "border top", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                mainClasses : {cardBorder : 'border-t'}
              }))
            } },
            { text: "border bottom", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                mainClasses : {cardBorder : 'border-b'}
              }))
            } },
          ],
        },
        {
          id: 9,
          header: "Card Rounded",
          values: [
            { text: "full rounded", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                mainClasses : {cardRounded : 'rounded-xl'}
              }))
            } },
            { text: "rounded large", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                mainClasses : {cardRounded : 'rounded-lg'}
              }))
            } },
            { text: "rounded meduim", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                mainClasses : {cardRounded : 'rounded-md'}
              }))
            } },
            { text: "rounded-sm", function: () => {
              dispatch(updateDiv({
                pageNumber : selectedPageNumber ,
                id : selectedDiv, 
                mainClasses : {cardRounded : 'rounded-sm'}
              }))
            } },
          ],
        },
      ],
    },

  ];

  const handleFirstSideItemClick = (header: string, id?: number) => {
    dispatch(setSelectedFirstSideItem({ selectedItem: header }));
    if (header === "Header" || header === "Text" || header === "Line") {
      dispatch(addDiv({pageNumber : selectedPageNumber , header }));
    }

    //  important : list addition
    if (header === "List") {
      const id = crypto.randomUUID();
      dispatch(addDiv({pageNumber : selectedPageNumber , header: "List", listId: id }));
      dispatch(
        addListDiv({
          pageNumber : selectedPageNumber ,
          id,
          classes: [],
          listItems: [{ id: crypto.randomUUID(), listId: id }], //{ id: crypto.randomUUID(), listId: id }
        })
      );
    }

    if(header === 'Card-group'){
       const id = crypto.randomUUID();
      dispatch(addDiv({ pageNumber : selectedPageNumber , header: "Card", cardId: id }));
      dispatch(
        addCardDiv({
          pageNumber : selectedPageNumber ,
          id,
          classes: [],
          cardItems: [{id: crypto.randomUUID() , type : 'Div' , cardId : id}],
        })
      );
    }

    if(header === 'Add Page'){
     dispatch(addPage());
    }

    if(header === 'Clear Page'){
       dispatch(clearPage({pageNumber : selectedPageNumber }))
    }

  };

  const handleFilesChange = async(e: React.ChangeEvent<HTMLInputElement>) => {
    const id = crypto.randomUUID();
    dispatch(addDiv({pageNumber : selectedPageNumber , header: "Image-group", imageGroupId: id }));

    dispatch(addImageGroupDiv({pageNumber : selectedPageNumber , id, classes: [], imageItems: [] }));

    const files = e.target.files;
    if (!files) return;

    const url = []
    for(const file of files){
      url.push(URL.createObjectURL(file))
    }

    dispatch(addImageItem({ pageNumber : selectedPageNumber ,imageGroupId : id, content : url}))
    
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const id = crypto.randomUUID();
    dispatch(addDiv({pageNumber : selectedPageNumber , id , header: "Image" }));

    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file)
    dispatch(addDiv({pageNumber : selectedPageNumber ,header : 'Image' , content : url}))
  };


  useEffect(() => {
   const run = () => {
    if(selectedListItem === '0' && selectedCardItem === '0'){
    const selectedDivObg = dummyData?.find((data) => data.id === selectedDiv)
    dispatch(setSelectedFirstSideItem({ selectedItem: selectedDivObg?.header })); 
    }else if(selectedDiv === '0'){
     dispatch(setSelectedFirstSideItem({ selectedItem: 'Text'})); 
    }  
   }
   run()
  },[selectedDiv , selectedListItem])

  return (
    <div className="w-[250px] border-2 flex min-h-[450px] rounded-md ">
      {/* first side bar */}
      <div className="border-r-2 w-[50px] px-2 py-2 flex flex-col gap-2 items-center justify-between">
        {/* top first side bar icons */}
        <div>
          {firstSideItems.filter((item) => item.position === 'top').map((item, id) => (
           <div
            key={id}
            className="cursor-pointer px-1 py-1 rounded-md bg-zinc-100 border-gray-300 opacity-60"
          >
            {item.header === "Image-group" ? (
              <div className="relative ">
                <div className="z-10">{item.icon}</div>
                <div className="absolute z-10 top-4 left-0.5 text-rose-700 ">
                  <input
                    type="file"
                    className="opacity-0 w-6 h-6 cursor-pointer absolute top-[-20px] left-[-5px]"
                    accept="image/*"
                    multiple
                    onChange={handleFilesChange}
                  />
                </div>
              </div>
            ) : item.header === "Image" ? (
              <div className="relative ">
                <div className="z-10">{item.icon}</div>
                <div className="absolute z-10 top-4 left-0.5 text-rose-700 ">
                  <input
                    type="file"
                    className="opacity-100 w-6 h-6 cursor-pointer absolute top-[-20px] left-[-5px]"
                    accept="image/*"
                    onChange={handleFileChange}
                  />
                </div>
              </div>
            ) : (
              <div
                onClick={() => handleFirstSideItemClick(item.header, item.id)}
              >
                {item.icon}
              </div>
            )}
           </div>
          ))}
        </div>
        {/* end top first side bar icons */}

        {/* bottom first side bar icons */}
        <div>
          {firstSideItems.filter((item) => item.position === 'bottom').map((item, id) => (
           <div
            key={id}
            className="cursor-pointer px-1 py-1 rounded-md bg-zinc-100 border-gray-300 opacity-60"
          >
              <div
                onClick={() => handleFirstSideItemClick(item.header, item.id)}
              >  {item.icon}</div>
           </div>
          ))}
        </div>
        {/* end bottom first side bar icons */}
        
      </div>
      {/* end first side bar */}

      {/* second side bar */}
      <div className="flex-1 px-3 py-5 h-[450px] overflow-y-scroll">
        <div className="mb-[10px] px-1 py-1 rounded-md text-[#a52c2d] font-bold bg-zinc-100 border-gray-300">
          {secondSideItems[selectedSecondSideItem || 0].header}
        </div>
        <div className=" flex flex-col gap-3">
          {secondSideItems[selectedSecondSideItem || 0].items.map(
            (headItem, id) => (
              <div key={id} className="flex flex-col gap-1">
                <div className=" tracking-wider text-[#a52c2d]">
                  {headItem.header}
                </div>
                <div className="pl-2 text-zinc-600 font-medium">
                  {headItem.values.map((secondItem, id) => (
                    <div key={id} onClick={() => secondItem.function()}>
                      {secondItem.text}
                    </div>
                  ))}
                </div>
              </div>
            )
          )}
        </div>
      </div>

      {/* end second side bar */}
    </div>
  );
}

export default PageTextEditorSidebar;
