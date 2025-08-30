function filterProducts() {
  const value = document.getElementById("priceFilter").value;
  const cards = Array.from(document.querySelectorAll(".product-card"));

  cards.sort((a, b) => {
    const priceA = parseInt(a.querySelector("p").innerText.replace(/[₹,]/g, ""));
    const priceB = parseInt(b.querySelector("p").innerText.replace(/[₹,]/g, ""));
    return value === "low" ? priceA - priceB :
           value === "high" ? priceB - priceA : 0;
  });

  const container = document.querySelector(".products");
  cards.forEach(card => container.appendChild(card)); // Reorder the DOM
}
// On page load, check saved preference
window.onload = () => {
  const mode = localStorage.getItem("theme");
  if (mode === "dark") {
    document.body.classList.add("dark");
  }
};

// Toggle and save preference
function toggleDarkMode() {
  document.body.classList.toggle("dark");
  const mode = document.body.classList.contains("dark") ? "dark" : "light";
  localStorage.setItem("theme", mode);
}
let selectedProduct = null;

function openProductModal(image, title, price) {
  document.getElementById("modalImage").src = image;
  document.getElementById("modalTitle").innerText = title;
  document.getElementById("modalPrice").innerText = price;
  selectedProduct = title;
  document.getElementById("productModal").style.display = "flex";
}

function closeProductModal() {
  document.getElementById("productModal").style.display = "none";
}

function modalAddToCart() {
  if (selectedProduct) {
    addToCart(selectedProduct);
    closeProductModal();
  }
}
