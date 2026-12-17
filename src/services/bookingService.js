import api from "./api";
import { datesOverlap } from "../utils/dates";

// true when the property is available and has no confirmed booking
// that overlaps with the given dates
export async function isPropertyFree(propertyId, checkIn, checkOut) {
  const propertyResponse = await api.get(`/properties/${propertyId}`);

  if (!propertyResponse.data.available) {
    return false;
  }

  const bookingsResponse = await api.get("/bookings", {
    params: { propertyId, status: "confirmed" }
  });

  return !bookingsResponse.data.some((booking) =>
    datesOverlap(
      checkIn,
      checkOut,
      booking.checkIn,
      booking.checkOut
    )
  );
}
