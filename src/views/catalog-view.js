// Vue du catalogue
import { formatPrice, formatStock } from "../format.js";

export function createProductCard(product) {
  const card = document
    .querySelector("#product-template")
    .content.firstElementChild.cloneNode(true);
  card.dataset.id = product.id;
  card.querySelector(".product-name").textContent = product.name;
  card.querySelector(".product-category").textContent = product.category;
  card.querySelector(".product-price").textContent = formatPrice(product.price);
  card.querySelector(".product-stock").textContent = formatStock(product.stock);
  card.classList.toggle("is-out-of-stock", product.stock === 0);
  card.querySelector(".add-to-cart").disabled = product.stock === 0;
  return card;
}

export function renderProducts(listElement, products) {
  if (products.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "Aucun produit ne correspond à votre recherche";
    listElement.replaceChildren(empty);
    return;
  }
  listElement.replaceChildren(...products.map(createProductCard));
}

export function renderCount(element, count) {
  element.textContent = count === 0 ? "Aucun produit" : `${count} produit${count > 1 ? "s" : ""}`;
}
