import { configureStore } from "@reduxjs/toolkit";
import resultsReducer from "../reducers/resultsReducer";
import favouritesReducer from "../reducers/favouritesReducer";

const store = configureStore({
  reducer: {
    results: resultsReducer,
    favourites: favouritesReducer,
  },
});

export default store;
