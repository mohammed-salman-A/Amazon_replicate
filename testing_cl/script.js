 document.getElementById('searchForm').addEventListener('submit', function(event) {
      event.preventDefault(); // Stop the form from reloading the page

      const query = document.getElementById('searchInput').value.trim().toLowerCase();

      // Product name → Page mapping
      const productPages = {
        "laptop": "laptop.html",
        "shoes": "shoes.html",
        "phone": "phone.html",
        "watch": "watch.html",
        "headphones": "headphones.html"
      };

      // Check and redirect
      if (productPages[query]) {
        window.location.href = productPages[query];
      } else {
        alert("Product not found! Try searching for laptop, shoes, phone, watch, or headphones.");
      }
    });