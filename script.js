// Simple cart functionality
let cartCount = 0;

document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("click", () => {
    cartCount++;
    alert("Added to cart! Items: " + cartCount);
  });
});