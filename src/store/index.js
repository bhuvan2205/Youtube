import { configureStore } from "@reduxjs/toolkit";
import appReducer from "@/store/slices/appSlice";
import { youtubeApi } from "@/store/api/youtubeApi";

export const store = configureStore({
  reducer: {
    app: appReducer,
    [youtubeApi.reducerPath]: youtubeApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(youtubeApi.middleware),
});
