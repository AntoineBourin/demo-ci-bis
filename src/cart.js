// Panier : un module n'est évalué qu'une fois, son état est donc partagé par toute l'application
const lines = new Map(); // id du produit -> { product, quantity }

export function addToCart(product) {
  const quantity = lines.get(product.id)?.quantity ?? 0;
  lines.set(product.id, { product, quantity: quantity + 1 });
}

export function getCartLines() {
  return [...lines.values()];
}

export function getCartCount() {
  return getCartLines().reduce((sum, line) => sum + line.quantity, 0);
}

export function clearCart() {
  lines.clear();
}
