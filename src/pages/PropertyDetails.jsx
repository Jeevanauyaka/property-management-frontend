import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import api from "../services/api";
import { getUser } from "../services/auth";
import PropertyCard from "../components/PropertyCard";
import {
  addFavorite,
  removeFavorite
} from "../features/favoritesSlice";
import { addToCart } from "../features/cartSlice";
import { addMonths, todayString, tomorrowString } from "../utils/dates";
import {
  formatINR,
  getDiscountPercent,
  getOriginalPrice
} from "../utils/pricing";
import "../styles/details.css";

function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [property, setProperty] = useState(null);
  const [related, setRelated] = useState([]);
  const [activeTab, setActiveTab] = useState("amenities");

  // Lease options chosen by the tenant
  const [checkIn, setCheckIn] = useState(tomorrowString());
  const [months, setNights] = useState(1);
  const [tenants, setGuests] = useState(1);

  const isFavorite = useSelector((state) =>
    state.favorites.items.some((item) => item.id === id)
  );

  const inCart = useSelector((state) =>
    state.cart.items.some((item) => item.id === id)
  );

  useEffect(() => {
    async function getProperty() {
      try {
        const response = await api.get(`/properties/${id}`);
        setProperty(response.data);

        // Related properties: same city or same category
        const all = await api.get("/properties");

        setRelated(
          all.data
            .filter(
              (item) =>
                item.id !== response.data.id &&
                (item.location === response.data.location ||
                  item.category === response.data.category)
            )
            .slice(0, 3)
        );
      } catch (error) {
        console.log(error);
        toast.error("Property not found.");
        navigate("/properties");
      }
    }

    getProperty();
  }, [id, navigate]);

  if (!property) {
    return <h2 className="page-loading">Loading...</h2>;
  }

  const originalPrice = getOriginalPrice(property);
  const discount = getDiscountPercent(property);

  function buildStay() {
    return { ...property, checkIn, months, tenants };
  }

  function handleAddToCart() {
    if (inCart) {
      toast.info("This property is already in your cart.");
      return;
    }

    dispatch(addToCart(buildStay()));
    toast.success(`"${property.name}" added to Cart 🛒`);
  }

  function handleBookNow() {
    const lease = buildStay();
    const user = getUser();

    // Same page we want to open after login
    const checkoutPage = {
      pathname: "/checkout",
      state: { directItem: lease }
    };

    if (!user) {
      toast.warning("Please log in to book this property.");
      navigate("/login", { state: { from: checkoutPage } });
      return;
    }

    navigate(checkoutPage.pathname, { state: checkoutPage.state });
  }

  function handleFavorite() {
    if (isFavorite) {
      dispatch(removeFavorite(property.id));
      toast.info("Removed from Favorites");
    } else {
      dispatch(addFavorite(property));
      toast.success("Added to Favorites ❤️");
    }
  }

  return (
    <div className="details-page">
      <div className="breadcrumbs">
        <Link to="/">Home</Link> / <Link to="/properties">Properties</Link> /{" "}
        <span>{property.name}</span>
      </div>

      <div className="details-card">
        <div className="details-image">
          <img src={property.image} alt={property.name} />

          {property.badge && <span className="property-badge">{property.badge}</span>}
          {discount > 0 && (
            <span className="property-discount">-{discount}% OFF</span>
          )}
        </div>

        <div className="details-content">
          <div className="details-top">
            <span className="details-agency">{property.agency}</span>
            <span className="details-rating">
              ⭐ {property.rating} ({property.reviewsCount || 48} reviews)
            </span>
          </div>

          <h1>{property.name}</h1>

          <p className="details-location">
            📍 {property.location} • {property.category} • 👥 Up to {property.capacity} tenants
          </p>

          <div className="details-price">
            <span className="final">{formatINR(property.price)}</span>
            {originalPrice > property.price && (
              <span className="old">{formatINR(originalPrice)}</span>
            )}
            <span className="per-month">/ month</span>
            <small>+ 12% GST at checkout</small>
          </div>

          <p className={property.available ? "status-ok" : "status-no"}>
            {property.available
              ? "● Available for booking"
              : "● Currently not available"}
          </p>

          <p className="details-desc">{property.description}</p>

          {property.available && (
            <>
              <div className="lease-picker">
                <div>
                  <label>Move-in Date</label>
                  <input
                    type="date"
                    min={todayString()}
                    value={checkIn}
                    onChange={(e) => e.target.value && setCheckIn(e.target.value)}
                  />
                </div>

                <div>
                  <label>Months</label>
                  <div className="stepper">
                    <button
                      type="button"
                      onClick={() => setNights(Math.max(1, months - 1))}
                    >
                      -
                    </button>
                    <span>{months}</span>
                    <button
                      type="button"
                      onClick={() => setNights(Math.min(30, months + 1))}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div>
                  <label>Tenants</label>
                  <div className="stepper">
                    <button
                      type="button"
                      onClick={() => setGuests(Math.max(1, tenants - 1))}
                    >
                      -
                    </button>
                    <span>{tenants}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setGuests(Math.min(property.capacity, tenants + 1))
                      }
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <p className="lease-summary">
                Move-out: <strong>{addMonths(checkIn, months)}</strong> • Property
                total: <strong>{formatINR(property.price * months)}</strong>
              </p>
            </>
          )}

          <div className="details-actions">
            {property.available && (
              <>
                <button className="cta-cart" onClick={handleAddToCart}>
                  {inCart ? "✓ In Cart" : "🛒 Add to Cart"}
                </button>

                <button className="cta-book" onClick={handleBookNow}>
                  ⚡ Book Now
                </button>
              </>
            )}

            <button className="cta-fav" onClick={handleFavorite}>
              {isFavorite ? "❤️ Saved" : "🤍 Save"}
            </button>
          </div>

          <div className="details-tabs">
            <div className="tabs-header">
              <button
                className={activeTab === "amenities" ? "active" : ""}
                onClick={() => setActiveTab("amenities")}
              >
                Amenities
              </button>
              <button
                className={activeTab === "policies" ? "active" : ""}
                onClick={() => setActiveTab("policies")}
              >
                Agency Policies
              </button>
              <button
                className={activeTab === "cancel" ? "active" : ""}
                onClick={() => setActiveTab("cancel")}
              >
                Cancellation
              </button>
            </div>

            <div className="tabs-body">
              {activeTab === "amenities" && (
                <ul>
                  {property.amenities.map((item, index) => (
                    <li key={index}>✔ {item}</li>
                  ))}
                </ul>
              )}

              {activeTab === "policies" && (
                <ul>
                  <li>Move-in from 12:00 PM, move-out until 11:00 AM</li>
                  <li>A valid photo ID is required at move-in</li>
                  <li>Maximum {property.capacity} tenants are allowed in this property</li>
                  <li>Smoking is not allowed inside the properties</li>
                </ul>
              )}

              {activeTab === "cancel" && (
                <ul>
                  <li>Cancel any time from the My Bookings page</li>
                  <li>Cancelled dates become available for other tenants</li>
                  <li>Refunds for online payments reach you in 5-7 working days</li>
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="related-section">
          <h2>You May Also Like</h2>

          <div className="properties-grid">
            {related.map((item) => (
              <PropertyCard key={item.id} property={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default PropertyDetails;
