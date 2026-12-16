import { describe, expect, it } from "vitest";
import { computeOrder } from "./pricing.js";

const line = (price, quantity = 1) => ({
  product: { id: "p1", price },
  quantity,
});

describe("computeOrder", () => {
  it("additionne les lignes du panier", () => {
    const order = computeOrder([line(20, 2), line(30)]);

    expect(order.subtotal).toBe(70);
  });

  it("10% de remise sur le sous total", () => {
    const order = computeOrder([line(100)], "BIENVENUE10");

    expect(order.discount).toBe(10);
    expect(order.total).toBe(90);
  });

  it("accepte le code promo minuscule et avec espaces", () => {
    const order = computeOrder([line(100)], "  bienvenue10   ");

    expect(order.discount).toBe(10);
    expect(order.total).toBe(90);
  });

  it("accepte le code promo minuscule et avec espaces", () => {
    const order = computeOrder([line(100)], "hello20");

    expect(order.discount).toBe(0);
    expect(order.total).toBe(100);
  });

  it.each([
    { price: 49.99, code: "", shipping: 4.9 },
    { price: 50, code: "", shipping: 0 },
    { price: 60, code: "", shipping: 0 },
    { price: 52, code: "BIENVENUE10", shipping: 4.9 },
  ])(
    "livraison à $shipping, $code, $price - frais de livraisons en fonction du montant",
    ({ price, code, shipping }) => {
      const resultShipping = computeOrder([line(price)], code).shipping;

      expect(resultShipping).toBe(shipping);
    },
  );

  it("panier vide", () => {
    const order = computeOrder([]);

    expect(order).toEqual({ subtotal: 0, discount: 0, shipping: 0, total: 0 });
  });

  it("arrondi au centime", () => {
    expect(computeOrder([line(29.9, 3)]).subtotal).toBe(89.7);
  });
});
