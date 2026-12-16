// Vue des avis clients (chargée à la demande par main.js)
export function renderReviews(container, product, reviews) {
  const title = document.createElement("h2");
  title.textContent = `Avis : ${product.name}`;
  if (reviews.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "Aucun avis pour ce produit";
    container.replaceChildren(title, empty);
    return;
  }
  const items = reviews.map((review) => {
    const block = document.createElement("div");
    block.className = "review";
    const author = document.createElement("p");
    author.className = "review-author";
    author.textContent = `${review.author} · ${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}`;
    const comment = document.createElement("p");
    comment.className = "review-comment";
    comment.textContent = review.comment;
    block.append(author, comment);
    return block;
  });
  container.replaceChildren(title, ...items);
}
