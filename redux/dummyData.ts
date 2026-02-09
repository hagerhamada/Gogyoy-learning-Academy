import { createSlice } from "@reduxjs/toolkit";

export interface Class {
  width?: string;
  height?: string;
  rounded?: string;
  border?: string;
  color?: string;
  font?: string;
  text_size?: string;
  bg_color?: string;
}
export interface TextClasses {
  textSize?: string;
  textStyle?: string; // tracking , font-bold , tighter
  textColor?: string;
}

export interface ImageClasses {
  imageWidth?: string;
  imageHeight?: string; // tracking , font-bold , tighter
  imageRound?: string;
  imageBorder?: string;
}

interface ListGroupClasses {
  listWidth?: string;
  listBorder?: string;
  listRounded?: string;
  listBackGroundColor?: string;
  listStyle?: string;
  listFontType?: string;
  listTextSize?: string;
  listTextColor?: string;
  listSpacing?: string;
}

interface MainDivClassses {
  listPosition?: string;
}

interface MainCardClasses {
 itemsDistribution? : string, // items-center justify-end  this according to image and list of items
 cardWidth ?: string,
 cardPosition ? :string,
 cardFlexType? : string ,//flex flex-col flex-row-reverse flex-col-reverse
 cardItemGap? : string ,
 cardTextSize ?: string ,
 cardBackGroundColor? : string ,
 cardFontType? : string ,
 cardTextColor? : string ,
 cardBorder? : string ,
 cardRounded? : string
}

export interface DivData {
  id: string;
  header: string;
  content: string;
  classes: TextClasses | ImageClasses | ListGroupClasses;
  mainDivClasses?: MainDivClassses | MainCardClasses; // this for image group main div or list or cardGroup
}

export interface DummyDataState {
  data: DivData[];
  lastAddedId?: string | null;
  selectedDiv?: string;
}

const initialState: DummyDataState = {
  data: [
    //div
    {
      id: "0",
      header: "Header",
      content: "",
      classes: {},
      mainDivClasses: {},
    },
  ],
  lastAddedId: null,
  selectedDiv: "0",
};

const dummyDataSlice = createSlice({
  name: "dummyData",
  initialState,
  reducers: {
    addDiv: (state, action) => {
      const id = crypto.randomUUID();
      const { cardId ,listId, imageGroupId, header, content, classes , mainDivClasses} = action.payload;
      state.data.push({
        id: listId || cardId || imageGroupId || id,
        header: header || "",
        content: content || "",
        classes: classes || {},
        mainDivClasses : mainDivClasses || {}
      });
      state.lastAddedId = id;
      state.selectedDiv = id;
    },

    updateDiv: (state, action) => {
      const { id, content, classes, mainClasses , keepOldClasses = false} = action.payload;

      const selectedDiv = state.data.find((div) => div.id === id);

      if (selectedDiv) {
        if (content !== undefined) {
          selectedDiv.content = content;
        }

        if (classes) {
          const key = Object.keys(classes)[0];
          const value = classes[key];

          if (selectedDiv.classes[key] === value) {
            delete selectedDiv.classes[key]; // remove
          } else {
            selectedDiv.classes = {
              ...selectedDiv.classes,
              ...classes,
            }; // replace
          }
        }

        if (mainClasses && keepOldClasses){
          selectedDiv.mainDivClasses = {
              ...selectedDiv.mainDivClasses,
              ...mainClasses,
          }
        }else if(mainClasses){
          const key = Object.keys(mainClasses)[0];
          const value = mainClasses[key];

          if (selectedDiv.mainDivClasses[key] === value) {
            delete selectedDiv.mainDivClasses[key]; // remove
          } else {
            selectedDiv.mainDivClasses = {
              ...selectedDiv.mainDivClasses,
              ...mainClasses,
            }; // replace
          }
        }

      }
    },

    // selectedDiv.classes = {
    //         ...selectedDiv.classes,
    //         ...classes,
    //       };

    setSelectedDiv: (state, action) => {
      const { id } = action.payload;

      state.selectedDiv = id;
    },
  },
});

export const { addDiv, updateDiv, setSelectedDiv } = dummyDataSlice.actions;
export default dummyDataSlice.reducer;
