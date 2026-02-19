import { SET_RESULTS, SET_RESULTS_LOADING, SET_RESULTS_ERROR } from "../actions";

const initialState = {
  results: [],
  loading: false,
  error: null,
};

const resultsReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_RESULTS:
      return {
        ...state,
        results: action.payload,
        loading: false,
        error: null,
      };

    case SET_RESULTS_LOADING:
      return {
        ...state,
        loading: action.payload,
      };

    case SET_RESULTS_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    default:
      return state;
  }
};

export default resultsReducer;
