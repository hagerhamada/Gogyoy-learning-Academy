import { createSlice } from "@reduxjs/toolkit";
import { Class } from "./dummyData";

interface ImageItem {
  id?: string;
  header?: "imageItem";
  content?: string;
  imageGroupId: number | string;
  classes?: Class[];
}

interface ImageGroup {
  id?: number | string;
  classes?: string[];
  imageItems?: ImageItem[];
}

export interface ImageGroupState {
  images: ImageGroup[];
  selectedImage?: number;
}

const initialState: ImageGroupState = {
  images: [],
};

const imagesSlice = createSlice({
  name: "images",
  initialState,
  reducers: {
    addImageGroupDiv: (state, action) => {
      if (!Array.isArray(state.images)) {
        state.images = [];
      }

      const { id, classes, imageItems } = action.payload;

      const existImageGroup = state.images.find(
        (imageGroup) => imageGroup.id === id
      );

      if (!existImageGroup) {
        state.images.push({
          //[imageGroup1 , imageGroup2 , imageGroup3 , imageGroup4]
          id, // imageGroupId
          classes: classes || [], // imageGroupClasses
          imageItems,
        });
      }
    },

    addImageItem: (state, action) => {
      const { imageGroupId, content, classes } = action.payload; // content = [مجموعة روابط لصور]

      const selectedImageGroup = state.images.find(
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
    },

    updateImageItem: (state, action) => {
      const { imageGroupId, content, imageId } = action.payload;

      const selectedImageGroup = state.images.find(
        (image) => image.id === imageGroupId
      );
      const selectedImage = selectedImageGroup?.imageItems?.find(
        (image) => image.id === imageId
      );

      if (selectedImage) {
        selectedImage.content = content;
      }
    },
  },
});

export const { addImageGroupDiv, addImageItem, updateImageItem } =
  imagesSlice.actions;
export default imagesSlice.reducer;
