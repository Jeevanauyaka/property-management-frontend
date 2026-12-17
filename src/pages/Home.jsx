import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import PropertyCard from "../components/PropertyCard";
import "../styles/home.css";

const categories = [
  {
    name: "Apartment",
    tagline: "Simple, clean and affordable",
    image: "https://images.unsplash.com/photo-1631049421450-348ccd7f8949?auto=format&fit=crop&w=600&q=80"
  },
  {
    name: "Villa",
    tagline: "Extra space and comfort",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=600&q=80"
  },
  {
    name: "House",
    tagline: "Premium luxury stays",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80"
  }
];

function Home() {
  const navigate = useNavigate();
  const [trending, setTrending] = useState([]);

  useEffect(() => {
    async function getTrending() {
      try {
        const response = await api.get("/properties");

        // Top 4 properties by rating
        const top = [...response.data]
          .sort((a, b) => b.rating - a.rating)
          .slice(0, 4);

        setTrending(top);
      } catch (error) {
        console.log("Error fetching properties:", error);
      }
    }

    getTrending();
  }, []);

  return (
    <div className="home-page">
      <div className="announcement-bar">
        ✨ <strong>Limited Offer:</strong> Use code <code>HOME20</code> in
        your cart for 20% OFF your lease
      </div>

      <section className="hero-banner">
        <span className="hero-tag">🔥 Winter Holiday Deals Are Live</span>

        <h1>
          Comfort In Every Lease, <br />
          <span>Memories In Every Trip</span>
        </h1>

        <p>
          Explore handpicked agencies, deluxe properties and luxury houses.
          Compare prices, save your favourites and book in seconds.
        </p>

        <div className="hero-buttons">
          <Link to="/properties" className="hero-primary">
            Explore Properties 🏢
          </Link>

          <button
            type="button"
            className="hero-secondary"
            onClick={() => navigate("/properties?category=House")}
          >
            View Luxury Houses →
          </button>
        </div>

        <div className="hero-stats">
          <div><strong>500+</strong><span>Agencies</span></div>
          <div><strong>50+</strong><span>Cities</span></div>
          <div><strong>4.8 ⭐</strong><span>Tenant Rating</span></div>
        </div>
      </section>

      <section className="home-section">
        <div className="section-head">
          <span className="subtag">Property Types</span>
          <h2>Browse By Category</h2>
        </div>

        <div className="category-grid">
          {categories.map((item) => (
            <div
              key={item.name}
              className="category-card"
              onClick={() => navigate(`/properties?category=${item.name}`)}
            >
              <img src={item.image} alt={item.name} />

              <div className="category-overlay">
                <h3>{item.name}</h3>
                <p>{item.tagline}</p>
                <span>Explore →</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="home-section">
        <div className="section-head row">
          <div>
            <span className="subtag">Tenant Favourites</span>
            <h2>Top Rated Properties</h2>
          </div>

          <Link to="/properties" className="view-all">
            View All Properties →
          </Link>
        </div>

        <div className="properties-grid">
          {trending.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      <section className="promo-banner">
        <span className="promo-tag">EXCLUSIVE OFFER</span>
        <h2>Flat 20% OFF On Your Next Lease</h2>
        <p>Add properties to your cart and apply this code before checkout:</p>
        <div className="coupon-box">HOME20</div>
        <Link to="/properties" className="promo-btn">
          Claim Your Discount
        </Link>
      </section>

      <section className="home-section">
        <div className="section-head">
          <span className="subtag">Our Promise</span>
          <h2>Why Book With Us?</h2>
        </div>

        <div className="perks-grid">
          <div className="perk-box">
            <div>🏢</div>
            <h3>Verified Agencies</h3>
            <p>Every agency is checked for quality, cleanliness and safety.</p>
          </div>

          <div className="perk-box">
            <div>💰</div>
            <h3>Best Prices</h3>
            <p>Transparent pricing with GST shown before you pay.</p>
          </div>

          <div className="perk-box">
            <div>⚡</div>
            <h3>Instant Confirmation</h3>
            <p>Your booking is confirmed the moment you complete payment.</p>
          </div>

          <div className="perk-box">
            <div>🔄</div>
            <h3>Easy Cancellation</h3>
            <p>Change of plans? Cancel from My Bookings in one click.</p>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="section-head">
          <span className="subtag">Sample Reviews</span>
          <h2>Loved By Travellers</h2>
        </div>

        <div className="testimonials">
          <div className="testimonial">
            <div>⭐⭐⭐⭐⭐</div>
            <p>"Spotless property, great view and a super smooth booking process."</p>
            <h4>Aanya • Mumbai</h4>
          </div>

          <div className="testimonial">
            <div>⭐⭐⭐⭐⭐</div>
            <p>"Paid with UPI in seconds and the confirmation came instantly."</p>
            <h4>Rahul • Bengaluru</h4>
          </div>

          <div className="testimonial">
            <div>⭐⭐⭐⭐⭐</div>
            <p>"Booked a family suite for the weekend. The kids loved it!"</p>
            <h4>Pooja • Hyderabad</h4>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
