import { configureStore } from "@reduxjs/toolkit";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import { combineReducers } from "redux";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";

// slices

import dummyDataReducer from "@/redux/dummyData";
import selectedItemReducer from '@/redux/selectedItem'
import listsReducer from '@/redux/lists'
import imagesReducer from '@/redux/images'
import cardsReducer from '@/redux/cardsGroup'
import pagesReducer from '@/redux/pagesState'

// config خاص بالـ details reducer
const detailsPersistConfig = {
  key: "dummyData",
  storage,
};

// combine reducers
const rootReducer = combineReducers({
  dummyData: dummyDataReducer,
  pages : pagesReducer,
  selectedItem : selectedItemReducer,
  lists : listsReducer ,
  cards : cardsReducer,
  images : imagesReducer
});


// config رئيسي
const rootPersistConfig = {
  key: "root",
  storage,
};

const persistedReducer = persistReducer(
  rootPersistConfig,
  rootReducer
);



// إنشاء الـ store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

// persistor
export const persistor = persistStore(store);

// types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// hooks مخصصة
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;