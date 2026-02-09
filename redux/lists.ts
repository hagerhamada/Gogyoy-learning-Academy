
import { createSlice } from "@reduxjs/toolkit";
import { Class } from "./dummyData";
import { List } from "lucide-react";

interface ListGroupClasses {
  listWidth? : string ,
  listHeight? : string ,
  listBorder? : string ,
  listRounded? : string ,
  listBackGroundColor? : string ,
  listPosition? : string ,
  listStyle? : string ,
  listFontType? : string ,
  listTextSize? : string ,
  listTextColor? : string ,
  listSpacing? : string
}

interface ListItem {
  id?: string;
  header?: "listItem";
  content?: string;
  listId: number | string;
  classes?: Class[];
}

interface List {
  id?: number | string;
  classes?: ListGroupClasses; // main classes
  listItems?: ListItem[];
}

export interface ListState {
  lists: List[];
  selectedList?: number;
  selectedListItem? : string
}

const initialState: ListState = {
  lists: [],
  selectedListItem : '0'
};

const listsSlice = createSlice({
  name: "lists",
  initialState,
  reducers: {
    addListDiv: (state, action) => {
      if (!Array.isArray(state.lists)) {
        state.lists = [];
      }

      const { id, classes, listItems } = action.payload;

      state.lists.push({
        id,
        classes: classes || [],
        listItems,
      });
    },

    updateListDiv: (state, action) => {
      const {listId , classes} = action.payload

      const existList = state.lists.find((list) => list.id === listId)

      if(existList){
        if(classes){
          const key = Object.keys(classes)[0]
          const value = classes[key]

          if(existList.classes[key] === value){
            delete existList.classes[key]
          }else {
            existList.classes = {
              ...existList.classes ,
              ...classes
            }
          }
        }
      }
    },

    addListItem: (state, action) => {
      const { listId, content, classes } = action.payload;

      const selectedList = state.lists.find((list) => list.id === listId);
      if (selectedList) {
        if (!selectedList.listItems) selectedList.listItems = [];
        selectedList.listItems.push({
          id: crypto.randomUUID(),
          listId,
          content,
          classes: classes || [],
        });
      }
    },

    updateListItem: (state, action) => {
      const { listId, content, divId } = action.payload;

      const selectedList = state.lists.find((list) => list.id === listId);
      const selectedDiv = selectedList?.listItems?.find(
        (div) => div.id === divId
      );

      if (selectedDiv) {
        selectedDiv.content = content;
      }
    },

    clearLists: (state) => {
      if (!Array.isArray(state.lists)) {
        state.lists = [];
      } else {
        state.lists.length = 0; // مسح العناصر بدل إعادة تعيين array
      }
      state.selectedList = undefined;
    },
    setSelectedListItem: (state, action) => {
      const { id } = action.payload;

      state.selectedListItem = id;
    },
  },
});

export const { addListDiv, addListItem, updateListItem, clearLists , setSelectedListItem , updateListDiv} =
  listsSlice.actions;
export default listsSlice.reducer;


// --------------------------------------------------------
