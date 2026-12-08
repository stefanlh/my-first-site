function orderTotal(price, quantity) {
  return price * 1.15 * quantity;
}
console.log(orderTotal(800, 5));

let result = orderTotal(800, 5).toFixed;
document.getElementById("total").textContent = result;
