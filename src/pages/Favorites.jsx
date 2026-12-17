import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  clearFavorites,
  removeFavorite
} from "../features/favoritesSlice";
import { addToCart } from "../features/cartSlice";
import { getUser } from "../services/auth";
import { tomorrowString } from "../utils/dates";
import { formatINR } from "../utils/pricing";
import "../styles/catalog.css";

function Favorites() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const favorites = useSelector((state) => state.favorites.items);

  function handleMoveToCart(property) {
    dispatch(addToCart(property));
    dispatch(removeFavorite(property.id));
    toast.success(`"${property.name}" moved to your Cart 🛒`);
  }

  function handleBookNow(property) {
    const checkoutPage = {
      pathname: "/checkout",
      state: {
        directItem: { ...property, checkIn: tomorrowString(), months: 1, tenants: 1 }
      }
    };

    if (!getUser()) {
      toast.warning("Please log in to book this property.");
      navigate("/login", { state: { from: checkoutPage } });
      return;
    }

    navigate(checkoutPage.pathname, { state: checkoutPage.state });
  }

  function handleRemove(property) {
    dispatch(removeFavorite(property.id));
    toast.info(`"${property.name}" removed from Favorites`);
  }

  if (favorites.length === 0) {
    return (
      <div className="empty-box">
        <div className="empty-icon">💖</div>
        <h1>Your Favorites</h1>
        <p>Tap the heart on any property to save it here for later.</p>
        <Link to="/properties" className="primary-link">
          Explore Properties
        </Link>
      </div>
    );
  }

  return (
    <div className="catalog-page">
      <div className="catalog-hero">
        <div>
          <span className="subtag">Saved For Later</span>
          <h1>My Favorites ({favorites.length})</h1>
        </div>

        <button
          type="button"
          className="admin-cta danger"
          onClick={() => dispatch(clearFavorites())}
        >
          Clear All
        </button>
      </div>

      <div className="properties-grid">
        {favorites.map((property) => (
          <div key={property.id} className="property-card">
            <div className="property-media">
              <Link to={`/properties/${property.id}`}>
                <img src={property.image} alt={property.name} />
              </Link>

              <button
                type="button"
                className="heart-btn"
                onClick={() => handleRemove(property)}
                title="Remove from Favorites"
              >
                ✕
              </button>
            </div>

            <div className="property-body">
              <span className="property-agency">{property.agency}</span>

              <h3 className="property-title">
                <Link to={`/properties/${property.id}`}>{property.name}</Link>
              </h3>

              <p className="property-info">📍 {property.location} • {property.category}</p>

              <div className="property-price-row">
                <span className="property-price">{formatINR(property.price)}</span>
                <span className="property-month">/ month</span>
              </div>

              <div className="property-actions">
                <button
                  type="button"
                  className="btn-cart"
                  onClick={() => handleMoveToCart(property)}
                >
                  🛒 Move to Cart
                </button>

                <button
                  type="button"
                  className="btn-book"
                  onClick={() => handleBookNow(property)}
                >
                  ⚡ Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Favorites;
