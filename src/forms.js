// Formulaire « Nouveau produit » : lecture, validation, affichage des erreurs
export function readProductForm(form) {
  const data = new FormData(form);
  return {
    name: data.get("name").trim(),
    category: data.get("category"),
    price: Number(data.get("price").replace(",", ".")),
    stock: Number(data.get("stock")),
  };
}

export function validateProduct(product) {
  const errors = {};
  if (product.name === "") errors.name = "Le nom est obligatoire";
  if (!Number.isFinite(product.price) || product.price <= 0)
    errors.price = "Le prix doit être un nombre positif";
  return errors;
}

export function showErrors(form, errors) {
  for (const element of form.querySelectorAll("[data-error-for]")) {
    const name = element.dataset.errorFor;
    const input = form.elements.namedItem(name);
    element.textContent = errors[name] ?? "";
    if (errors[name]) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
  }
}
