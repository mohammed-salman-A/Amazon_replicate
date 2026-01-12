document.addEventListener("DOMContentLoaded", function () {
  // === CART FUNCTIONALITY ===
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  function updateCartCount() {
    document.querySelectorAll("#cartCount").forEach(el => {
      el.textContent = cart.length;
    });
  }

  updateCartCount();

  // Handle Add to Cart buttons
  document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", () => {
      const name = button.dataset.name;
      const price = button.dataset.price;

      const product = { name, price };
      cart.push(product);
      localStorage.setItem("cart", JSON.stringify(cart));
      updateCartCount();
      alert(`${name} added to cart!`);
    });
  });

  // === SEARCH FUNCTIONALITY ===
  const searchInput = document.getElementById("searchInput");
  const searchButton = document.querySelector(".srh-icon");

  function handleSearch() {
    const query = searchInput.value.toLowerCase().trim();

    if (query === "") {
      alert("Please enter a product name to search.");
      return;
    }

    // Match keywords to pages
    if (query.includes("mobile") || query.includes("phone")) {
      window.location.href = "./mobile.html";
    } else if (query.includes("laptop") || query.includes("macbook") || query.includes("hp")) {
      window.location.href = "./laptop.html";
    } else if (query.includes("all") || query.includes("product")) {
      window.location.href = "./all.html";
    } else if (query.includes("sell")) {
      window.location.href = "./sell.html";
    } else {
      alert("Product not found! Try searching for laptop, phone, or mobile.");
    }
  }

  searchButton.addEventListener("click", handleSearch);
  searchInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") handleSearch();
  });
});
