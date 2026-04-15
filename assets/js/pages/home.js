import { PRODUCTS } from "../data/products.js";
import { addToCart } from "../cart/cart.js";
import { createProductCardMarkup } from "../ui/ui.js";

function renderProducts() {
  const grid = document.querySelector("[data-products-grid]");
  if (!grid) {
    return;
  }
  grid.innerHTML = PRODUCTS.map((product) => `
    <div class="col-12 col-lg-4">
      ${createProductCardMarkup(product)}
    </div>
  `).join("");
}

function bindEvents() {
  const grid = document.querySelector("[data-products-grid]");
  if (!grid) {
    return;
  }
  grid.addEventListener("click", (event) => {
    const target = event.target.closest("[data-action='add-to-cart']");
    if (!target) {
      return;
    }
    const productId = target.dataset.productId;
    addToCart(productId);
    target.textContent = "Agregado";
    setTimeout(() => {
      target.textContent = "Agregar al carrito";
    }, 700);
  });
}

function initHome() {
  renderProducts();
  bindEvents();
}

initHome();
