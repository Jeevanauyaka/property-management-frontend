import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  addFavorite,
  removeFavorite
} from "../features/favoritesSlice";
import { addToCart } from "../features/cartSlice";
import { isAdmin } from "../services/auth";
import {
  formatINR,
  getDiscountPercent,
  getOriginalPrice
} from "../utils/pricing";
import "../styles/catalog.css";

function PropertyCard({ property, onDelete }) {
  const dispatch = useDispatch();

  // Edit / Delete are shown only to admins, and only on pages
  // that pass an onDelete function (Properties page)
  const canManage = isAdmin() && onDelete;

  const isFavorite = useSelector((state) =>
    state.favorites.items.some((item) => item.id === property.id)
  );

  const inCart = useSelector((state) =>
    state.cart.items.some((item) => item.id === property.id)
  );

  const originalPrice = getOriginalPrice(property);
  const discount = getDiscountPercent(property);

  function toggleFavorite() {
    if (isFavorite) {
      dispatch(removeFavorite(property.id));
      toast.info(`"${property.name}" removed from Favorites`);
    } else {
      dispatch(addFavorite(property));
      toast.success(`"${property.name}" added to Favorites ❤️`);
    }
  }

  function handleAddToCart() {
    if (inCart) {
      toast.info("This property is already in your cart.");
      return;
    }

    dispatch(addToCart(property));
    toast.success(`"${property.name}" added to Cart 🛒`);
  }

  return (
    <div className="property-card">
      <div className="property-media">
        <Link to={`/properties/${property.id}`}>
          <img src={property.image} alt={property.name} loading="lazy" />
        </Link>

        {property.badge && (
          <span className="property-badge">{property.badge}</span>
        )}

        {discount > 0 && (
          <span className="property-discount">-{discount}%</span>
        )}

        <button
          type="button"
          className="heart-btn"
          onClick={toggleFavorite}
          title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
        >
          {isFavorite ? "❤️" : "🤍"}
        </button>
      </div>

      <div className="property-body">
        <div className="property-meta-top">
          <span className="property-agency">{property.agency}</span>
          <span className="property-rating">
            ⭐ {property.rating} ({property.reviewsCount || 48})
          </span>
        </div>

        <h3 className="property-title">
          <Link to={`/properties/${property.id}`}>{property.name}</Link>
        </h3>

        <p className="property-info">
          📍 {property.location} • {property.category} • 👥 {property.capacity} tenants
        </p>

        <div className="property-price-row">
          <span className="property-price">{formatINR(property.price)}</span>
          {originalPrice > property.price && (
            <span className="property-old-price">{formatINR(originalPrice)}</span>
          )}
          <span className="property-month">/ month</span>
        </div>

        {property.available ? (
          <div className="property-actions">
            <button
              type="button"
              className="btn-cart"
              onClick={handleAddToCart}
            >
              {inCart ? "✓ In Cart" : "🛒 Add to Cart"}
            </button>

            <Link to={`/book/${property.id}`} className="btn-book">
              ⚡ Book Now
            </Link>
          </div>
        ) : (
          <p className="property-sold-out">Currently not available</p>
        )}

        <div className="property-secondary">
          <Link to={`/properties/${property.id}`}>View Details</Link>

          {canManage && (
            <>
              <Link to={`/edit-property/${property.id}`} className="edit-link">
                ✏️ Edit
              </Link>

              <button
                type="button"
                className="delete-link"
                onClick={() => onDelete(property.id)}
              >
                🗑️ Delete
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default PropertyCard;
