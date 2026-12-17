// Logged-in user is saved in db.json (/session) through json-server
import api from "./api";

let currentUser = null;

export async function loadUser() {
  const { data } = await api.get("/session");
  currentUser = data.user || null;
}

export function getUser() {
  return currentUser;
}

export function saveUser(user) {
  currentUser = user;
  api.put("/session", { user });
}

export function removeUser() {
  currentUser = null;
  api.put("/session", { user: null });
}

// true only when the logged-in user has the "admin" role
export function isAdmin() {
  return currentUser?.role === "admin";
}
