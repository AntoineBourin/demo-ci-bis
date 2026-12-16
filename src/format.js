import { formatDistanceToNow } from "date-fns";
import { fr } from "date-fns/locale";

// formatDistanceToNow(new Date(date), { addSuffix: true, locale: fr }) → « il y a 5 jours »

// Formatage pour l'affichage
const priceFormatter = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "EUR",
});

export function formatAge(date) {
  return formatDistanceToNow(new Date(date), { addSuffix: true, locale: fr });
}

export function formatPrice(price) {
  return priceFormatter.format(price);
}

export function formatStock(stock) {
  return stock > 0 ? `En stock (${stock})` : "Rupture de stock";
}
