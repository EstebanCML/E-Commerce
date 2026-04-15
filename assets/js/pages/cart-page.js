import {
  addToCart,
  clearCart,
  decreaseFromCart,
  getCartDetailedItems,
  removeFromCart
} from "../cart/cart.js";
import { formatPrice } from "../ui/ui.js";

function createCartRow(item) {
  return `
    <article class="tz-list-item py-3 d-flex gap-3 align-items-center">
      <img src="${item.product.image}" alt="${item.product.name}" width="88" height="64" class="rounded-2 object-fit-cover">
      <div class="flex-grow-1">
        <h2 class="h6 mb-1">${item.product.name}</h2>
        <p class="small text-secondary mb-2">${item.product.brand}</p>
        <div class="d-flex gap-2 flex-wrap">
          <button class="btn btn-sm tz-btn-ghost" data-action="minus" data-id="${item.product.id}">-</button>
          <span class="small align-self-center">Cantidad: ${item.quantity}</span>
          <button class="btn btn-sm tz-btn-ghost" data-action="plus" data-id="${item.product.id}">+</button>
          <button class="btn btn-sm btn-outline-danger" data-action="remove" data-id="${item.product.id}">Quitar</button>
        </div>
      </div>
      <p class="mb-0 fw-bold">${formatPrice(item.total)}</p>
    </article>
  `;
}

function renderCart() {
  const list = document.querySelector("[data-cart-list]");
  const subtotal = document.querySelector("[data-cart-subtotal]");
  const empty = document.querySelector("[data-cart-empty]");
  const items = getCartDetailedItems();
  const subtotalValue = items.reduce((sum, item) => sum + item.total, 0);

  if (!list || !subtotal || !empty) {
    return;
  }

  if (!items.length) {
    list.innerHTML = "";
    empty.classList.remove("d-none");
  } else {
    empty.classList.add("d-none");
    list.innerHTML = items.map(createCartRow).join("");
  }

  subtotal.textContent = formatPrice(subtotalValue);
}

function bindEvents() {
  const wrapper = document.querySelector("[data-cart-panel]");
  const clearBtn = document.querySelector("[data-action='clear-cart']");
  if (!wrapper) {
    return;
  }

  wrapper.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) {
      return;
    }
    const { action, id } = button.dataset;
    if (action === "plus") {
      addToCart(id);
    } else if (action === "minus") {
      decreaseFromCart(id);
    } else if (action === "remove") {
      removeFromCart(id);
    }
    renderCart();
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      clearCart();
      renderCart();
    });
  }
}

function initCartPage() {
  renderCart();
  bindEvents();
}

initCartPage();
