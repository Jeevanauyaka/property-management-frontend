
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { toast } from "react-toastify";

function AddProperty() {
  const navigate = useNavigate();

  const [property, setProperty] = useState({
    name: "",
    agency: "",
    location: "",
    category: "",
    price: "",
    rating: "",
    image: "",
    description: "",
    capacity: "",
    available: true,
    amenities: ""
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setProperty({
      ...property,
      [name]: value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const newProperty = {
        ...property,
        price: Number(property.price),
        rating: Number(property.rating),
        capacity: Number(property.capacity),
        amenities: property.amenities
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
      };

      await api.post("/properties", newProperty);

      toast.success("Property added successfully!");

      navigate("/properties");
    } catch (error) {
      console.log("Error adding property:", error);
      toast.error("Unable to add property.");
    }
  }

  return (
    <div className="form-container">
      <h1>Add New Property</h1>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Property Name"
          value={property.name}
          onChange={handleChange}
          required
        />

        <input
          name="agency"
          placeholder="Agency Name"
          value={property.agency}
          onChange={handleChange}
          required
        />

        <input
          name="location"
          placeholder="Location"
          value={property.location}
          onChange={handleChange}
          required
        />

        <input
          name="category"
          placeholder="Category"
          value={property.category}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Price per month"
          min="1"
          value={property.price}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="rating"
          placeholder="Rating (0 to 5)"
          min="0"
          max="5"
          step="0.1"
          value={property.rating}
          onChange={handleChange}
          required
        />

        <input
          name="image"
          placeholder="Image URL"
          value={property.image}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Property Description"
          value={property.description}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="capacity"
          placeholder="Tenant Capacity"
          min="1"
          value={property.capacity}
          onChange={handleChange}
          required
        />

        <input
          name="amenities"
          placeholder="Amenities (Wi-Fi, AC, TV)"
          value={property.amenities}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Add Property
        </button>
      </form>
    </div>
  );
}

export default AddProperty;
