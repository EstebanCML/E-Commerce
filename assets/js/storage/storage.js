const CART_KEY = "tz_cart_v1";

export function readCartFromStorage() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

export function writeCartToStorage(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
}
