function orderTotal(price, quantity) {
  return price * 1.15 * quantity;
}
console.log(orderTotal(800, 5));

let result = orderTotal(800, 5).toLocaleString("en-ZA", {
  style: "currency",
  currency: "ZAR",
});

document.getElementById("total").textContent = result;
document.getElementById("product-name").textContent = "Festool drill";
document.getElementById("product-price").textContent = (1250).toLocaleString(
  "en-ZA",
  {
    style: "currency",
    currency: "ZAR",
  },
);

let button = document.getElementById("buy-button");
let cartCount = 0;
button.addEventListener("click", function () {
  cartCount = cartCount + 1;
  document.getElementById("cart-count").textContent =
    "Items in cart: " + cartCount;
  console.log(cartCount);
});
