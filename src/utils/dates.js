// Helper functions for booking dates

// Today's date as "YYYY-MM-DD" (used for the min attribute of date inputs)
export function todayString() {
  const now = new Date();
  const local = new Date(
    now.getTime() - now.getTimezoneOffset() * 60000
  );

  return local.toISOString().split("T")[0];
}

// Add days to a "YYYY-MM-DD" date and return "YYYY-MM-DD"
export function addDays(dateString, days) {
  const date = new Date(`${dateString}T00:00:00`);
  date.setDate(date.getDate() + days);

  const local = new Date(
    date.getTime() - date.getTimezoneOffset() * 60000
  );

  return local.toISOString().split("T")[0];
}

// Tomorrow's date - the default move-in for properties added to the cart
export function tomorrowString() {
  return addDays(todayString(), 1);
}

// Number of months between move-in and move-out
export function calculateNights(checkIn, checkOut) {
  if (!checkIn || !checkOut) {
    return 0;
  }

  // Any part of a month is charged as a full month
  let months = 0;
  while (addMonths(checkIn, months) < checkOut) months++;

  return months;
}

// Two stays overlap when each starts before the other one ends.
// ISO dates ("YYYY-MM-DD") can be compared as plain strings.
export function datesOverlap(startA, endA, startB, endB) {
  return startA < endB && endA > startB;
}

// "2026-12-25" -> "25 Dec 2026"
export function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

// Add months to a "YYYY-MM-DD" date (31 Jan + 1 month gives the end of Feb)
export function addMonths(dateString, months) {
  const [y, m, d] = dateString.split("-").map(Number);
  const lastDay = new Date(Date.UTC(y, m - 1 + months + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m - 1 + months, Math.min(d, lastDay)))
    .toISOString().split("T")[0];
}
