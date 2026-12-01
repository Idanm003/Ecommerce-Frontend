function formatPrice(price = 0) {
  return "$" + Number(price).toFixed(2);
}

function formatStock(stock = 0) {
  return stock + " items left in stock";
}

function formatDate(date = "") {
  return new Date(date).toLocaleString("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function showPlaceholderImage(e) {
  e.target.onerror = null;
  e.target.src = "/items/no-image.svg";
}

export { formatPrice, formatStock, formatDate, showPlaceholderImage };
