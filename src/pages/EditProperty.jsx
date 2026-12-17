
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import { toast } from "react-toastify";

function EditProperty() {
  const { id } = useParams();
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
    amenities: ""
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProperty();
  }, [id]);

  async function getProperty() {
    try {
      const response = await api.get(`/properties/${id}`);

      setProperty({
        ...response.data,
        amenities: response.data.amenities.join(", ")
      });
    } catch (error) {
      console.log("Error fetching property:", error);
      toast.error("Property not found.");
      navigate("/properties");
    } finally {
      setLoading(false);
    }
  }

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
      const updatedProperty = {
        ...property,
        price: Number(property.price),
        rating: Number(property.rating),
        capacity: Number(property.capacity),
        amenities: property.amenities
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
      };

      await api.put(`/properties/${id}`, updatedProperty);

      toast.success("Property updated successfully!");

      navigate("/properties");
    } catch (error) {
      console.log("Error updating property:", error);
      toast.error("Unable to update property.");
    }
  }

  if (loading) {
    return <h2>Loading property...</h2>;
  }

  return (
    <div className="form-container">
      <h1>Edit Property</h1>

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
          placeholder="Rating"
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
          Update Property
        </button>
      </form>
    </div>
  );
}

export default EditProperty;
