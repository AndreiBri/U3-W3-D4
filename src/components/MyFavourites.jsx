import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { removeFavourite } from "../redux/actions";

const MyFavourites = () => {
  const dispatch = useDispatch();
  const favourites = useSelector((state) => state.favourites.favouriteCompany || []);

  const handleRemove = (id) => {
    dispatch(removeFavourite(id));
  };

  return (
    <div className="container my-3">
      <h2>My favourites</h2>

      {favourites.length === 0 ? (
        <p>No favourites yet.</p>
      ) : (
        <ul>
          {favourites.map((company) => (
            <li key={company._id} className="list-unstyled d-flex justify-content-between align-items-center">
              <Link to={`/${company.company_name}`}>{company.company_name}</Link>
              <button className="btn btn-sm btn-danger my-3" onClick={() => handleRemove(company._id)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MyFavourites;
