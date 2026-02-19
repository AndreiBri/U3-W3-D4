export const ADD_FAVOURITE = "ADD_FAVOURITE";
export const REMOVE_FAVOURITE = "REMOVE_FAVOURITE";
export const SET_RESULTS = "SET_RESULTS";
export const SET_RESULTS_LOADING = "SET_RESULTS_LOADING";
export const SET_RESULTS_ERROR = "SET_RESULTS_ERROR";

export const addFavourite = (company) => ({
  type: ADD_FAVOURITE,
  payload: company,
});

export const removeFavourite = (id) => ({
  type: REMOVE_FAVOURITE,
  payload: id,
});

export const setResults = (results) => ({
  type: SET_RESULTS,
  payload: results,
});

export const setResultsLoading = (isLoading) => ({
  type: SET_RESULTS_LOADING,
  payload: isLoading,
});

export const setResultsError = (errorMessage) => ({
  type: SET_RESULTS_ERROR,
  payload: errorMessage,
});

export const fetchCompanies = (query) => (dispatch) => {
  fetch(`https://strive-benchmark.herokuapp.com/api/jobs?search=${query}&limit=20`)
    .then((res) => {
      if (res.ok) {
        return res.json();
      } else {
        throw new Error("Errore fetch", res);
      }
    })
    .then((data) => {
      dispatch(setResults(data.data));
      dispatch(setResultsLoading(false));
    })
    .catch((err) => {
      dispatch(setResultsError(err.message));
      dispatch(setResultsLoading(false));
      console.log("Erorre nelle Fetch", err);
    });
};
