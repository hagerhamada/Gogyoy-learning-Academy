import { createSlice } from "@reduxjs/toolkit";
import { ImageClasses, TextClasses } from "./dummyData";

interface CardGroupClasses {
  cardWidth? : string ,
  cardHeight? : string ,
  cardBorder? : string ,
  cardRounded? : string ,
  cardBackGroundColor? : string ,
  cardPosition? : string , 
  cardStyle? : string ,
  cardFontType? : string ,
  cardTextSize? : string ,
  cardTextColor? : string ,
  cardSpacing? : string
}

interface CardItem { // ['this is a div in card' , 'https://hagerImage.con']
  id?: string;
  header?: "cardItem";
  content?: string;
  cardId: number | string;
  type : 'Div' | 'Image';
  classes?: TextClasses | ImageClasses
}


interface CardGroup { // for one card
  id?: number | string;
  classes?: CardGroupClasses;
  cardItems?: CardItem[];
  containImage ?: boolean 
}

export interface CardGroupState {
  cards: CardGroup[];
  selectedCard?: number;
  selectedCardItem? : string,
}

const initialState: CardGroupState = {
  cards: [],
  selectedCardItem : '0'
};

const cardsSlice = createSlice({
  name: "cards",
  initialState,
  reducers: {
    addCardDiv: (state, action) => {
      if (!Array.isArray(state.cards)) {
        state.cards = [];
      }

      const { id, classes } = action.payload;

      state.cards.push({
        id,
        classes: classes || [],
        containImage : false
      });
    },

    updateCardDiv: (state, action) => {
      const {cardId , classes} = action.payload

      const existList = state.cards.find((list) => list.id === cardId)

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

    addCardItem: (state, action) => {
      const {cardId, content, classes , type , containImage } = action.payload;

      const selectedCard = state.cards.find((card) => card.id === cardId);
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
    },

    updateCardItem: (state, action) => {
      const { cardId, content, divId } = action.payload;

      const selectedList = state.cards.find((card) => card.id === cardId);
      const selectedDiv = selectedList?.cardItems?.find(
        (div) => div.id === divId
      );

      if (selectedDiv) {
        selectedDiv.content = content;
      }
    },

    setSelectedCardItem: (state, action) => {
      const { id } = action.payload;

      state.selectedCardItem = id;
    },
  },
});

export const { addCardDiv, addCardItem, updateCardItem , setSelectedCardItem , updateCardDiv} =
  cardsSlice.actions;
export default cardsSlice.reducer;
