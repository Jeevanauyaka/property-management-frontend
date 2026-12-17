import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../services/api";
import { isAdmin } from "../services/auth";
import PropertyCard from "../components/PropertyCard";
import "../styles/catalog.css";

function Properties() {
  // Footer / Home links open this page like /properties?category=House
  // (AppRoutes gives this page a new key when the URL changes)
  const [searchParams] = useSearchParams();

  const [properties, setProperties] = useState([]);

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState(
    searchParams.get("location") || "All"
  );
  const [category, setCategory] = useState(
    searchParams.get("category") || "All"
  );
  const [budget, setBudget] = useState("All");
  const [availableOnly, setAvailableOnly] = useState(false);
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    async function getProperties() {
      try {
        const response = await api.get("/properties");
        setProperties(response.data);
      } catch (error) {
        console.log("Error fetching properties:", error);
        toast.error("Unable to load properties. Is JSON Server running?");
      }
    }

    getProperties();
  }, []);

  async function deleteProperty(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this property?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await api.delete(`/properties/${id}`);

      setProperties((previousProperties) =>
        previousProperties.filter((property) => property.id !== id)
      );

      toast.success("Property deleted successfully!");
    } catch (error) {
      console.log("Error deleting property:", error);
      toast.error("Unable to delete property.");
    }
  }

  // Dropdown options and category pills are created from the real data
  const locations = [...new Set(properties.map((property) => property.location))];
  const categories = [
    "All",
    ...new Set(properties.map((property) => property.category))
  ];

  // Step 1: Search + Filters
  const filteredProperties = properties.filter((property) => {
    const text = `${property.name} ${property.agency} ${property.location} ${property.category}`.toLowerCase();

    const matchesSearch = text.includes(search.trim().toLowerCase());

    const matchesLocation =
      location === "All" || property.location === location;

    const matchesCategory =
      category === "All" || property.category === category;

    const matchesBudget =
      budget === "All" ||
      (budget === "Low" && property.price < 16000) ||
      (budget === "Medium" && property.price >= 16000 && property.price <= 32000) ||
      (budget === "High" && property.price > 32000);

    const matchesAvailability = !availableOnly || property.available;

    return (
      matchesSearch &&
      matchesLocation &&
      matchesCategory &&
      matchesBudget &&
      matchesAvailability
    );
  });

  // Step 2: Sorting (filter() already gave us a new array)
  if (sortBy === "priceLow") {
    filteredProperties.sort((a, b) => a.price - b.price);
  } else if (sortBy === "priceHigh") {
    filteredProperties.sort((a, b) => b.price - a.price);
  } else if (sortBy === "rating") {
    filteredProperties.sort((a, b) => b.rating - a.rating);
  }

  const hasFilters =
    search ||
    location !== "All" ||
    category !== "All" ||
    budget !== "All" ||
    availableOnly ||
    sortBy !== "default";

  function clearFilters() {
    setSearch("");
    setLocation("All");
    setCategory("All");
    setBudget("All");
    setAvailableOnly(false);
    setSortBy("default");
  }

  return (
    <div className="catalog-page">
      <div className="catalog-hero">
        <div>
          <span className="subtag">Curated Stays</span>
          <h1>Find Your Perfect Property</h1>
          <p>Compare agencies, houses and deals across your favourite cities.</p>
        </div>

        {isAdmin() && (
          <Link to="/add-property" className="admin-cta">
            + Add New Property
          </Link>
        )}
      </div>

      <div className="pills-bar">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            className={category === item ? "pill active" : "pill"}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="filters-bar">
        <div className="search-wrapper">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search by property, agency or city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button type="button" onClick={() => setSearch("")}>
              ✕
            </button>
          )}
        </div>

        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        >
          <option value="All">All Locations</option>
          {locations.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>

        <select
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
        >
          <option value="All">Any Budget</option>
          <option value="Low">Below ₹16,000</option>
          <option value="Medium">₹16,000 - ₹32,000</option>
          <option value="High">Above ₹32,000 (Luxury)</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="default">Featured</option>
          <option value="priceLow">Price: Low to High</option>
          <option value="priceHigh">Price: High to Low</option>
          <option value="rating">Top Rated ⭐</option>
        </select>

        <label className="check-label">
          <input
            type="checkbox"
            checked={availableOnly}
            onChange={(e) => setAvailableOnly(e.target.checked)}
          />
          Available only
        </label>
      </div>

      <div className="results-bar">
        <span>
          Showing <strong>{filteredProperties.length}</strong> of {properties.length} properties
          {category !== "All" && ` in ${category}`}
        </span>

        {hasFilters && (
          <button type="button" onClick={clearFilters}>
            Reset All Filters ✕
          </button>
        )}
      </div>

      {filteredProperties.length === 0 ? (
        <div className="empty-box">
          <div className="empty-icon">🔍</div>
          <h3>No properties found</h3>
          <p>We could not find any property matching your filters.</p>
          <button type="button" onClick={clearFilters}>
            Clear Filters &amp; Show All
          </button>
        </div>
      ) : (
        <div className="properties-grid">
          {filteredProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onDelete={deleteProperty}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Properties;
