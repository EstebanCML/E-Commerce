import { getCartCount } from "../cart/cart.js";

export function formatPrice(value) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0
  }).format(value);
}

export function renderNavbarCartCount() {
  const badge = document.querySelector("[data-cart-count]");
  if (!badge) {
    return;
  }
  badge.textContent = String(getCartCount());
}

export function initNavbarCartCountSync() {
  renderNavbarCartCount();
  document.addEventListener("cart:updated", renderNavbarCartCount);
}

export function createProductCardMarkup(product) {
  return `
    <article class="card tz-card text-light">
      <img src="${product.image}" class="tz-card-media" alt="${product.name}">
      <div class="card-body d-flex flex-column gap-2">
        <div class="d-flex justify-content-between align-items-start gap-3">
          <div>
            <p class="mb-0 text-secondary small">${product.brand} · ${product.category}</p>
            <h3 class="h5 mb-0">${product.name}</h3>
          </div>
          <span class="badge tz-accent-badge">${product.badge}</span>
        </div>
        <p class="small text-secondary mb-2">${product.shortDescription}</p>
        <div class="d-flex align-items-end gap-2 mt-auto">
          <p class="mb-0 tz-price">${formatPrice(product.price)}</p>
          <small class="tz-price-old">${formatPrice(product.oldPrice)}</small>
        </div>
        <div class="d-grid gap-2 mt-2">
          <a href="product.html?id=${product.id}" class="btn tz-btn-ghost">Ver detalle</a>
          <button type="button" class="btn tz-btn-main" data-action="add-to-cart" data-product-id="${product.id}">
            Agregar al carrito
          </button>
        </div>
      </div>
    </article>
  `;
}
