import { createSlice } from "@reduxjs/toolkit"

export interface SelectedItem {
 selectedFirstSideItem? : string ,
 selectedSecondSideItem? : number ,
 selectedDiv?: string;
 selectedListItem? : string; // item in list
 selectedCardItem? : string
} 

const initialState: SelectedItem = {}


const selectedItemSlice = createSlice({
  name : 'selectedItem',
  initialState , 
  reducers : {
   setSelectedFirstSideItem : (state , action) => {
    const {selectedItem} = action.payload

    state.selectedFirstSideItem = selectedItem
    if(selectedItem === 'Header'){
      state.selectedSecondSideItem = 0
    }
    if(selectedItem === 'Text'){
      state.selectedSecondSideItem = 1
    }
    if(selectedItem === 'Image'){
      state.selectedSecondSideItem = 2
    }
    if(selectedItem === 'Image-group'){
      state.selectedSecondSideItem = 2
    }
    if(selectedItem === 'List'){
      state.selectedSecondSideItem = 4
    }
    if(selectedItem === 'Card-group'){
      state.selectedSecondSideItem = 6
    }
   },
   setSelectedSecondSideItem : (state , action) => {
    const {selectedItem} = action.payload

    state.selectedSecondSideItem = selectedItem
   },
   setSelectedDiv: (state, action) => {
      const { id } = action.payload;

      state.selectedDiv = id;
      state.selectedCardItem = '0'
      state.selectedListItem = '0'
    },
    setSelectedListItem: (state, action) => {
      const { id } = action.payload;

      state.selectedListItem = id;
      state.selectedCardItem = '0'
      state.selectedDiv = '0'
    },
    setSelectedCardItem: (state, action) => {
      const { id } = action.payload;

      state.selectedCardItem = id;
      state.selectedListItem = '0'
      state.selectedDiv = '0'
    },
  }
})

export const { setSelectedFirstSideItem, setSelectedSecondSideItem , setSelectedDiv , setSelectedListItem , setSelectedCardItem} = selectedItemSlice.actions;
export default selectedItemSlice.reducer;