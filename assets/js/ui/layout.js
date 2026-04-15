import { initNavbarCartCountSync } from "./ui.js";

async function injectFragment(selector, fragmentPath, fallbackHtml = "") {
  const host = document.querySelector(selector);
  if (!host) {
    return;
  }

  try {
    const response = await fetch(fragmentPath);
    if (!response.ok) {
      throw new Error(`No se pudo cargar el fragmento: ${fragmentPath}`);
    }
    host.innerHTML = await response.text();
  } catch (error) {
    host.innerHTML = fallbackHtml;
  }
}

export async function initLayout() {
  await Promise.all([
    injectFragment(
      "[data-site-navbar]",
      "fragments/navbar.html",
      `<nav class="navbar navbar-dark bg-dark"><div class="container"><a class="navbar-brand" href="index.html">TechZone</a></div></nav>`
    ),
    injectFragment(
      "[data-site-footer]",
      "fragments/footer.html",
      `<div class="container py-4 text-center text-secondary"><small>No fue posible cargar el footer.</small></div>`
    )
  ]);

  initNavbarCartCountSync();
}

initLayout();
