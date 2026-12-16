// Statistiques du catalogue, livrées telles quelles par un autre prestataire
import { formatPrice } from "./format.js";

const CATEGORY_LABELS = {
  informatique: "Informatique",
  mobilier: "Mobilier",
  deco: "Décoration",
};

export function computeStats(products) {
  const available = products.filter((product) => product.stock > 0);
  const averagePrice = products.reduce((sum, product) => sum + product.price, 0) / products.length;
  const outOfStock = products.filter((product) => product.stock === 0);
  const categories = [...new Set(products.map((product) => CATEGORY_LABELS[product.category]))];
  return {
    total: products.length,
    available: available.length,
    outOfStock: outOfStock.length,
    averagePrice,
    categories,
  };
}

export function renderStats(container, products) {
  const stats = computeStats(products);
  const rows = [
    ["Produits", stats.total],
    ["Disponibles", stats.available],
    ["En rupture", stats.outOfStock],
    ["Prix moyen", formatPrice(stats.averagePrice)],
    ["Valeur du stock", formatPrice(stats.stockValue)],
    ["Catégories", stats.categories.join(", ")],
  ];
  const title = document.createElement("h2");
  title.textContent = "Statistiques";
  const list = document.createElement("dl");
  for (const [label, value] of rows) {
    const term = document.createElement("dt");
    term.textContent = label;
    const detail = document.createElement("dd");
    detail.textContent = value;
    list.append(term, detail);
  }
  container.replaceChildren(title, list);
}
