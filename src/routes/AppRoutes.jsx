import { Routes, Route, useLocation } from "react-router-dom";

import Home from "../pages/Home";
import Properties from "../pages/Properties";
import PropertyDetails from "../pages/PropertyDetails";
import AddProperty from "../pages/AddProperty";
import EditProperty from "../pages/EditProperty";
import Register from "../pages/Register";
import Login from "../pages/Login";
import Favorites from "../pages/Favorites";
import BookProperty from "../pages/BookProperty";
import MyBookings from "../pages/MyBookings";
import Cart from "../pages/Cart";
import Checkout from "../pages/Checkout";
import BookingSuccess from "../pages/BookingSuccess";
import AdminDashboard from "../pages/AdminDashboard";
import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {
  // A new key re-creates the Properties page when /properties?category=... changes
  const { search } = useLocation();

  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/properties" element={<Properties key={search} />} />

      <Route
        path="/properties/:id"
        element={<PropertyDetails />}
      />

      <Route path="/register" element={<Register />} />

      <Route path="/login" element={<Login />} />

      <Route path="/favorites" element={<Favorites />} />

      <Route path="/cart" element={<Cart />} />

      {/* Admin only */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute adminOnly={true}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/add-property"
        element={
          <ProtectedRoute adminOnly={true}>
            <AddProperty />
          </ProtectedRoute>
        }
      />

      <Route
        path="/edit-property/:id"
        element={
          <ProtectedRoute adminOnly={true}>
            <EditProperty />
          </ProtectedRoute>
        }
      />

      {/* Logged-in users */}
      <Route
        path="/book/:id"
        element={
          <ProtectedRoute>
            <BookProperty />
          </ProtectedRoute>
        }
      />

      <Route
        path="/checkout"
        element={
          <ProtectedRoute>
            <Checkout />
          </ProtectedRoute>
        }
      />

      <Route
        path="/booking-success/:reservationId"
        element={
          <ProtectedRoute>
            <BookingSuccess />
          </ProtectedRoute>
        }
      />

      <Route
        path="/my-bookings"
        element={
          <ProtectedRoute>
            <MyBookings />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default AppRoutes;
