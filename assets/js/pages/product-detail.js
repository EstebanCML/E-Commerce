import { getProductById } from "../data/products.js";
import { addToCart } from "../cart/cart.js";
import { formatPrice } from "../ui/ui.js";

function getProductIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get("id");
}

function renderDetail(product) {
  const root = document.querySelector("[data-product-detail]");
  if (!root) {
    return;
  }

  if (!product) {
    root.innerHTML = `
      <article class="tz-empty p-4 text-center">
        <h1 class="h3 mb-3">Producto no encontrado</h1>
        <p class="mb-3">El repuesto solicitado no existe o fue removido.</p>
        <a class="btn tz-btn-main" href="index.html">Volver al catalogo</a>
      </article>
    `;
    return;
  }

  root.innerHTML = `
    <article class="tz-detail-panel p-3 p-lg-4">
      <div class="row g-4 align-items-center">
        <div class="col-12 col-lg-6">
          <img src="${product.image}" class="img-fluid rounded-3" alt="${product.name}">
        </div>
        <div class="col-12 col-lg-6">
          <p class="text-secondary mb-1">${product.brand} · ${product.category}</p>
          <h1 class="display-font mb-2">${product.name}</h1>
          <p class="mb-3">${product.description}</p>
          <div class="d-flex align-items-end gap-2 mb-3">
            <p class="mb-0 tz-price">${formatPrice(product.price)}</p>
            <small class="tz-price-old">${formatPrice(product.oldPrice)}</small>
          </div>
          <div class="d-grid gap-2 d-sm-flex">
            <button class="btn tz-btn-main" data-add-detail="${product.id}">Agregar al carrito</button>
            <a class="btn tz-btn-ghost" href="cart.html">Ver carrito</a>
          </div>
        </div>
      </div>
    </article>
  `;
}

function bindEvents(product) {
  const button = document.querySelector("[data-add-detail]");
  if (!button || !product) {
    return;
  }
  button.addEventListener("click", () => {
    addToCart(product.id);
    button.textContent = "Agregado";
    setTimeout(() => {
      button.textContent = "Agregar al carrito";
    }, 700);
  });
}

function initDetail() {
  const product = getProductById(getProductIdFromUrl());
  renderDetail(product);
  bindEvents(product);
}

initDetail();
