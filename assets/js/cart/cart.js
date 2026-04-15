import { PRODUCTS } from "../data/products.js";
import { readCartFromStorage, writeCartToStorage } from "../storage/storage.js";

function emitCartUpdate() {
  document.dispatchEvent(new CustomEvent("cart:updated"));
}

function getProductMap() {
  return PRODUCTS.reduce((acc, product) => {
    acc[product.id] = product;
    return acc;
  }, {});
}

function saveCart(items) {
  writeCartToStorage(items);
  emitCartUpdate();
  return items;
}

export function getCartItems() {
  return readCartFromStorage();
}

export function getCartCount() {
  return getCartItems().reduce((sum, item) => sum + item.quantity, 0);
}

export function addToCart(productId) {
  const exists = PRODUCTS.some((product) => product.id === productId);
  if (!exists) {
    return getCartItems();
  }

  const items = getCartItems();
  const target = items.find((item) => item.productId === productId);
  if (target) {
    target.quantity += 1;
  } else {
    items.push({ productId, quantity: 1 });
  }
  return saveCart(items);
}

export function decreaseFromCart(productId) {
  const items = getCartItems();
  const target = items.find((item) => item.productId === productId);
  if (!target) {
    return items;
  }

  target.quantity -= 1;
  const nextItems = target.quantity <= 0
    ? items.filter((item) => item.productId !== productId)
    : items;
  return saveCart(nextItems);
}

export function removeFromCart(productId) {
  const items = getCartItems().filter((item) => item.productId !== productId);
  return saveCart(items);
}

export function clearCart() {
  return saveCart([]);
}

export function getCartDetailedItems() {
  const productMap = getProductMap();
  return getCartItems()
    .map((item) => {
      const product = productMap[item.productId];
      if (!product) {
        return null;
      }
      return {
        ...item,
        product,
        total: product.price * item.quantity
      };
    })
    .filter(Boolean);
}

export function getCartSubtotal() {
  return getCartDetailedItems().reduce((sum, item) => sum + item.total, 0);
}
