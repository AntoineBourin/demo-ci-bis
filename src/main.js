// Point d'entrée de l'application : relie les modules entre eux et à la page.
// Les dépendances vont dans un seul sens : main → vues / api / état / métier, jamais l'inverse.
import { createProduct, getProducts, getReviews, HttpError } from "./api.js";
import { addToCart, getCartCount, getCartLines } from "./cart.js";
import { readProductForm, showErrors, validateProduct } from "./forms.js";
import { formatPrice } from "./format.js";
import { computeOrder } from "./pricing.js";
import { getToken } from "./session.js";
import { debounce } from "./utils.js";
import { renderCount, renderProducts } from "./views/catalog-view.js";

const elements = {
  search: document.querySelector("#search"),
  list: document.querySelector("#product-list"),
  count: document.querySelector("#product-count"),
  status: document.querySelector("#status"),
  cartCount: document.querySelector("#cart-count"),
  form: document.querySelector("#product-form"),
  reviews: document.querySelector("#reviews"),
  showStats: document.querySelector("#show-stats"),
  stats: document.querySelector("#stats"),
  promoCode: document.querySelector("#promo-code"),
  order: {
    subtotal: document.querySelector("#order-subtotal"),
    discount: document.querySelector("#order-discount"),
    shipping: document.querySelector("#order-shipping"),
    total: document.querySelector("#order-total"),
  },
};

let products = [];
let currentRequest;

function render() {
  renderProducts(elements.list, products);
  renderCount(elements.count, products.length);
  renderOrder();
}

function renderOrder() {
  const order = computeOrder(getCartLines(), elements.promoCode.value);
  elements.cartCount.textContent = getCartCount();
  for (const [name, element] of Object.entries(elements.order))
    element.textContent = formatPrice(order[name]);
}

function showStatus(message, { error = false } = {}) {
  elements.status.textContent = message;
  elements.status.classList.toggle("error", error);
  elements.status.hidden = false;
}

function hideStatus() {
  elements.status.hidden = true;
}

async function loadCatalog(query = "") {
  currentRequest?.abort();
  currentRequest = new AbortController();
  showStatus("Chargement…");
  try {
    products = await getProducts({ query }, { signal: currentRequest.signal });
    render();
    hideStatus();
  } catch (error) {
    if (error.name === "AbortError") return;
    showStatus(`Impossible de charger le catalogue : ${error.message}`, {
      error: true,
    });
  }
}

async function showReviews(product) {
  try {
    // Import dynamique : le code de la vue n'est téléchargé qu'au premier clic
    const [{ renderReviews }, reviews] = await Promise.all([
      import("./views/reviews-view.js"),
      getReviews(product.id),
    ]);
    renderReviews(elements.reviews, product, reviews);
    elements.reviews.hidden = false;
  } catch (error) {
    showStatus(`Impossible de charger les avis : ${error.message}`, {
      error: true,
    });
  }
}

async function showStats() {
  try {
    const { renderStats } = await import("./stats.js");
    renderStats(elements.stats, products);
    elements.stats.hidden = false;
  } catch (error) {
    showStatus(`Statistiques indisponibles : ${error.message}`, {
      error: true,
    });
  }
}

elements.search.addEventListener(
  "input",
  debounce(() => loadCatalog(elements.search.value), 250),
);

elements.list.addEventListener("click", (event) => {
  const card = event.target.closest(".product-card");
  if (!card) return;
  const product = products.find((p) => p.id === card.dataset.id);
  if (event.target.closest(".add-to-cart")) {
    addToCart(product);
    renderOrder();
  }
  if (event.target.closest(".show-reviews")) {
    showReviews(product);
  }
});

elements.form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const product = readProductForm(elements.form);
  const errors = validateProduct(product);
  showErrors(elements.form, errors);
  if (Object.keys(errors).length > 0) return;
  elements.form.reset();
  try {
    const created = await createProduct(product, getToken());
    products = [...products, created];
    render();
    showStatus(`Produit « ${created.name} » créé`);
  } catch (error) {
    if (error instanceof HttpError && error.status === 401)
      showStatus("Votre session a expiré : reconnectez-vous", { error: true });
    else showStatus(`Création impossible : ${error.message}`, { error: true });
  }
});

elements.promoCode.addEventListener("input", renderOrder);
elements.showStats.addEventListener("click", showStats);

loadCatalog();
