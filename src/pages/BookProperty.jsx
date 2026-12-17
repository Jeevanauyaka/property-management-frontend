import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../services/api";
import { calculateNights, todayString } from "../utils/dates";
import "../styles/booking.css";

function BookProperty() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [property, setProperty] = useState(null);

  const [form, setForm] = useState({
    checkIn: "",
    checkOut: "",
    tenants: 1
  });

  useEffect(() => {
    async function getProperty() {
      try {
        const response = await api.get(`/properties/${id}`);

        if (!response.data.available) {
          toast.error("This property is not available for booking.");
          navigate("/properties");
          return;
        }

        setProperty(response.data);
      } catch (error) {
        console.log("Error fetching property:", error);
        toast.error("Property not found.");
        navigate("/properties");
      }
    }

    getProperty();
  }, [id, navigate]);

  function handleChange(e) {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });
  }

  if (!property) {
    return <h2>Loading property...</h2>;
  }

  // Calculated on every render, so the summary updates instantly
  const months = calculateNights(form.checkIn, form.checkOut);
  const totalPrice = months * property.price;

  function handleSubmit(e) {
    e.preventDefault();

    if (months < 1) {
      toast.error("Move-out date must be after move-in date.");
      return;
    }

    if (Number(form.tenants) > property.capacity) {
      toast.error(`This property allows a maximum of ${property.capacity} tenants.`);
      return;
    }

    // Payment and the final availability check happen on the Checkout page
    navigate("/checkout", {
      state: {
        directItem: {
          ...property,
          checkIn: form.checkIn,
          months,
          tenants: Number(form.tenants)
        }
      }
    });
  }

  return (
    <div className="booking-container">
      <div className="booking-property">
        <img src={property.image} alt={property.name} />

        <h2>{property.name}</h2>
        <p>{property.agency} - {property.location}</p>
        <p>₹ {property.price} / month</p>
        <p>Maximum tenants: {property.capacity}</p>
      </div>

      <form className="booking-form" onSubmit={handleSubmit}>
        <h2>Book This Property</h2>

        <label>Move-in Date</label>
        <input
          type="date"
          name="checkIn"
          min={todayString()}
          value={form.checkIn}
          onChange={handleChange}
          required
        />

        <label>Move-out Date</label>
        <input
          type="date"
          name="checkOut"
          min={form.checkIn || todayString()}
          value={form.checkOut}
          onChange={handleChange}
          required
        />

        <label>Number of Tenants</label>
        <input
          type="number"
          name="tenants"
          min="1"
          max={property.capacity}
          value={form.tenants}
          onChange={handleChange}
          required
        />

        <div className="price-summary">
          <p>
            ₹ {property.price} x {months} month(s)
          </p>
          <h3>Total: ₹ {totalPrice}</h3>
        </div>

        <button type="submit">Continue to Payment</button>
      </form>
    </div>
  );
}

export default BookProperty;
