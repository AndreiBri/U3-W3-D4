import { ADD_FAVOURITE, REMOVE_FAVOURITE } from "../actions";

const initialState = { favouriteCompany: [] };

const favouritesReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_FAVOURITE:
      if (state.favouriteCompany.some((c) => c._id === action.payload._id)) return state;
      return {
        ...state,
        favouriteCompany: [...state.favouriteCompany, action.payload], // <- CORRETTO
      };

    case REMOVE_FAVOURITE:
      return {
        ...state,
        favouriteCompany: state.favouriteCompany.filter((c) => c._id !== action.payload),
      };

    default:
      return state;
  }
};

export default favouritesReducer;
