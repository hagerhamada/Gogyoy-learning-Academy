import { createSlice } from "@reduxjs/toolkit";
import { CardGroupState } from "./cardsGroup";
import { DummyDataState } from "./dummyData";
import { ImageGroupState } from "./images";
import { ListState } from "./lists";
import { SelectedItem } from "./selectedItem";

export interface Page {
  pageNumber : number | string ,
  dummyData?: DummyDataState;
  lists?: ListState;
  images?: ImageGroupState;
  cards?: CardGroupState;
}

interface PagesGroupState {
  pages: Page[];
  SelectedItem :SelectedItem ,
  selectedPage : number | string
}

const initialState: PagesGroupState = {
  pages: [
    {  // this is the first page in pages group
      pageNumber: '1',
      dummyData: {
        data: [
          {
            id: "0",
            header: "Header",
            content: "",
            classes: {},
            mainDivClasses: {},
          },
        ],
      },
      lists : {
        lists : []
      },
      images : {
        images : []
      },
      cards : {
        cards : []
      }
    },
  ],
  selectedPage : '1',
  SelectedItem : {}
};

const pagesSlice = createSlice({
  name: "pages",
  initialState,
  reducers: {

    // page modification
    addPage : (state) => {
      const id = crypto.randomUUID()
      state.pages.push({  // this is the first page in pages group
      pageNumber: id,
      dummyData: {
        data: [
          {
            id: "0",
            header: "Header",
            content: "",
            classes: {},
            mainDivClasses: {},
          },
        ],
        },
       lists : {
        lists : []
       },
       images : {
        images : []
       },
       cards : {
        cards : []
       }
      })
      state.selectedPage = id
    },

    clearPage : (state , action) => {
      const {pageNumber} = action.payload

      const existPage = state.pages.find((page) => page.pageNumber === pageNumber)

      if(existPage){
       existPage.dummyData = {
        data: [
          {
            id: "0",
            header: "Header",
            content: "",
            classes: {},
            mainDivClasses: {},
          },
        ],
       }

       existPage.lists = {
        lists : []
       }

       existPage.images = {
        images : []
       }

       existPage.cards = {
        cards : []
       }

      }
    },

    setSelectedPageNumber : (state , action) => {
     const {pageNumber} = action.payload

     const existPage = state.pages.find((page) => page.pageNumber === pageNumber)

     if(existPage){
      state.selectedPage = pageNumber
     }
    },
    // end page modification

    // dummy data modification
   addDiv: (state, action) => { // in dummyData
    const { pageNumber ,cardId ,listId, imageGroupId, header, content, classes , mainDivClasses} = action.payload;

    const existPage = state.pages.find((page) => page.pageNumber === pageNumber)

    if(existPage){
      const id = crypto.randomUUID();
      existPage.dummyData?.data.push({
      id: listId || cardId || imageGroupId || id,
      header: header || "",
      content: content || "",
      classes: classes || {},
      mainDivClasses : mainDivClasses || {}
      });
      }
    },

    updateDiv: (state, action) => {
      const { pageNumber ,id, content, classes, mainClasses , keepOldClasses = false} = action.payload;

      const existPage = state.pages.find((page) => page.pageNumber === pageNumber)

      if(existPage){
       const selectedDiv = existPage.dummyData?.data.find((div) => div.id === id);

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
      }
      

      
    },

    // end dummy data modification


    // list data modification
     addListDiv: (state, action) => {
      const {pageNumber , id, classes, listItems } = action.payload;

      const existPage = state.pages.find((page) => page.pageNumber === pageNumber)

      if(existPage){
      //   if (!Array.isArray(existPage.lists)) {
      //   existPage.lists = [];
      //  }
        existPage.lists?.lists.push({
        id,
        classes: classes || [],
        listItems,
      });
      }
    },

    updateListDiv: (state, action) => {
      const {pageNumber ,listId , classes} = action.payload

      const existPage = state.pages.find((page) => page.pageNumber === pageNumber)

      if(existPage){
       const existList = existPage.lists?.lists.find((list) => list.id === listId)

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

     }
    
    },

    addListItem: (state, action) => {
      const {pageNumber , listId, content, classes } = action.payload;

      const existPage = state.pages.find((page) => page.pageNumber === pageNumber)

      if(existPage){
       const selectedList = existPage.lists?.lists.find((list) => list.id === listId);
       if (selectedList) {
        if (!selectedList.listItems) selectedList.listItems = [];
        selectedList.listItems.push({
          id: crypto.randomUUID(),
          listId,
          content,
          classes: classes || [],
        });
      }
      }  
    },

    updateListItem: (state, action) => {
      const {pageNumber, listId, content, divId } = action.payload;

      const existPage = state.pages.find((page) => page.pageNumber === pageNumber)

      if(existPage){
       const selectedList = existPage.lists?.lists.find((list) => list.id === listId);
         const selectedDiv = selectedList?.listItems?.find(
        (div) => div.id === divId
      );

      if (selectedDiv) {
        selectedDiv.content = content;
      }
      }    
    },
    // end list data mosification


    // image group modification
    addImageGroupDiv: (state, action) => {
      // if (!Array.isArray(state.images)) {
      //   state.images = [];
      // }

      const {pageNumber , id, classes, imageItems } = action.payload;

      const existPage = state.pages.find((page) => page.pageNumber === pageNumber)

      if(existPage){
        const existImageGroup = existPage.images?.images.find(
        (imageGroup) => imageGroup.id === id
      );

        if (!existImageGroup) {
        existPage.images?.images.push({
          //[imageGroup1 , imageGroup2 , imageGroup3 , imageGroup4]
          id, // imageGroupId
          classes: classes || [], // imageGroupClasses
          imageItems,
        });
       }
      }  
    },

    addImageItem: (state, action) => {
      const {pageNumber , imageGroupId, content, classes } = action.payload; // content = [مجموعة روابط لصور]

      const existPage = state.pages.find((page) => page.pageNumber === pageNumber)

      if(existPage){
       const selectedImageGroup = existPage.images?.images.find(
        (image) => image.id === imageGroupId
      );
      if (selectedImageGroup) {
        if (!selectedImageGroup.imageItems) selectedImageGroup.imageItems = [];

        for (let i = 0; i < content.length; i++) {
          selectedImageGroup.imageItems.push({
            id: crypto.randomUUID(),
            imageGroupId,
            content: content[i],
            classes: classes || [],
          });
        }
      }
      }  
    },

    updateImageItem: (state, action) => {
      const {pageNumber , imageGroupId, content, imageId } = action.payload;

      const existPage = state.pages.find((page) => page.pageNumber === pageNumber)

      if(existPage){
       const selectedImageGroup = existPage.images?.images.find(
        (image) => image.id === imageGroupId
       );

       const selectedImage = selectedImageGroup?.imageItems?.find(
        (image) => image.id === imageId
      );

      if (selectedImage) {
        selectedImage.content = content;
      }
     }    
    },
    // end image group modification


    // card modification
    addCardDiv: (state, action) => {
      // if (!Array.isArray(state.cards)) {  TODOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO
      //   state.cards = [];
      // }

      const {pageNumber , id, classes } = action.payload;

      const existPage = state.pages.find((page) => page.pageNumber === pageNumber)

      if(existPage){
       existPage.cards?.cards.push({
        id,
        classes: classes || [],
        containImage : false
      });
      }  
    },

    updateCardDiv: (state, action) => {
      const {pageNumber , cardId , classes} = action.payload

      const existPage = state.pages.find((page) => page.pageNumber === pageNumber)

      if(existPage){
       const existCard = existPage.cards?.cards.find((card) => card.id === cardId)
       if(existCard){
        if(classes){
          const key = Object.keys(classes)[0]
          const value = classes[key]

          if(existCard.classes[key] === value){
            delete existCard.classes[key]
          }else {
            existCard.classes = {
              ...existCard.classes ,
              ...classes
            }
          }
        }
      }
      }  
    },

    addCardItem: (state, action) => {
      const {pageNumber ,cardId, content, classes , type , containImage } = action.payload;

      const existPage = state.pages.find((page) => page.pageNumber === pageNumber)

      if(existPage){
       const selectedCard = existPage.cards?.cards.find((card) => card.id === cardId);
       if (selectedCard) {
        if (!selectedCard.cardItems) selectedCard.cardItems = [];
        if(containImage){selectedCard.containImage = containImage}
        selectedCard.cardItems.push({
          id: crypto.randomUUID(),
          cardId,
          content,
          type ,
          classes: classes || [],
        });
      }
      }  
    },

    updateCardItem: (state, action) => {
      const {pageNumber , cardId, content, divId } = action.payload;

      const existPage = state.pages.find((page) => page.pageNumber === pageNumber)

      if(existPage){
       const selectedCard = existPage.cards?.cards.find((card) => card.id === cardId);

       const selectedDiv = selectedCard?.cardItems?.find(
        (div) => div.id === divId
       );
       if (selectedDiv) {
        selectedDiv.content = content;
       }
      }    
    },
    // end card modification


    // selectedItem modification
    setSelectedFirstSideItem : (state , action) => {
    const {selectedItem} = action.payload

    state.SelectedItem.selectedFirstSideItem = selectedItem
    if(selectedItem === 'Header'){
      state.SelectedItem.selectedSecondSideItem = 0
    }
    if(selectedItem === 'Text'){
      state.SelectedItem.selectedSecondSideItem = 1
    }
    if(selectedItem === 'Image'){
      state.SelectedItem.selectedSecondSideItem = 2
    }
    if(selectedItem === 'Image-group'){
      state.SelectedItem.selectedSecondSideItem = 2
    }
    if(selectedItem === 'List'){
      state.SelectedItem.selectedSecondSideItem = 4
    }
    if(selectedItem === 'Line'){
      state.SelectedItem.selectedSecondSideItem = 5
    }
    if(selectedItem === 'Card-group'){
      state.SelectedItem.selectedSecondSideItem = 6
    }
    },

    setSelectedSecondSideItem : (state , action) => {
    const {selectedItem} = action.payload

    state.SelectedItem.selectedSecondSideItem = selectedItem
   },

   setSelectedDiv: (state, action) => {
      const { id } = action.payload;

      state.SelectedItem.selectedDiv = id; // for any div in dummy data and list group and card group and image group
      state.SelectedItem.selectedCardItem = '0'
      state.SelectedItem.selectedListItem = '0'
    },

    setSelectedListItem: (state, action) => {
      const { id } = action.payload;

      state.SelectedItem.selectedListItem = id;
      state.SelectedItem.selectedCardItem = '0'
      state.SelectedItem.selectedDiv = '0'
    },

    setSelectedCardItem: (state, action) => {
      const { id } = action.payload;

      state.SelectedItem.selectedCardItem = id;
      state.SelectedItem.selectedListItem = '0'
      state.SelectedItem.selectedDiv = '0'
    },
    // end selectedItem modification

  },
});

export const { addPage , setSelectedPageNumber , clearPage ,
  addDiv , updateDiv ,
   addListDiv , updateListDiv , addListItem ,
   updateListItem , addImageGroupDiv , addImageItem , updateImageItem,
   addCardDiv , updateCardDiv , addCardItem , updateCardItem,
   setSelectedFirstSideItem , setSelectedSecondSideItem , 
   setSelectedDiv , setSelectedListItem , setSelectedCardItem} = pagesSlice.actions;
export default pagesSlice.reducer;


// clearPage: (state, action) => {
//   const { pageNumber } = action.payload;

//   const pageIndex = state.pages.findIndex(
//     (page) => page.pageNumber === pageNumber
//   );

//   if (pageIndex === -1) return;

//   state.pages.splice(pageIndex, 1);

//   // لو الصفحة المحذوفة هي المختارة
//   if (state.selectedPage === pageNumber) {
//     if (state.pages.length > 0) {
//       state.selectedPage = state.pages[0].pageNumber;
//     } else {
//       // fallback – صفحة جديدة فاضية
//       const id = crypto.randomUUID();
//       state.pages.push({
//         pageNumber: id,
//         dummyData: { data: [] },
//         lists: { lists: [] },
//         images: { images: [] },
//         cards: { cards: [] },
//       });
//       state.selectedPage = id;
//     }
//   }
// },
