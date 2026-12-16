// Calcul du montant d'une commande.
//
// Règles métier :
// - BIENVENUE10 donne 10 % de remise sur le sous-total. La saisie du code ignore la casse
//   et les espaces autour. Un code inconnu est ignoré.
// - Livraison : 4,90 €, offerte à partir de 50 € d'achat, remise déduite.
// - Panier vide : pas de frais de livraison.
// - Tous les montants sont arrondis au centime.
const PROMO_CODES = { BIENVENUE10: 0.1 };
const SHIPPING_COST = 4.9;
const FREE_SHIPPING_FROM = 50;

const mathRound = (amount) => Math.round(amount * 100) / 100;

export function computeOrder(lines, promoCode = "") {
  const subtotal = mathRound(
    lines.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0),
  );
  const promo = mathRound(PROMO_CODES[promoCode.toUpperCase().trim()] ?? 0);
  const discount = mathRound(subtotal * promo);
  const shipping = mathRound(
    subtotal === 0 || subtotal - discount >= FREE_SHIPPING_FROM ? 0 : SHIPPING_COST,
  );
  const total = mathRound(subtotal - discount + shipping);
  return { subtotal, discount, shipping, total };
}
