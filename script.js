// Sample product data
const products = [
    { id: 1, name: "Blanket", price: 149, image: "blankit1.jpg" },
    { id: 2, name: "Home Storage", price: 199, image: "blankit2.jpg" },
    { id: 3, name: "Lighting Solution", price: 299, image: "home3.jpg" },
    { id: 4, name: "Figurines, Vases and More", price: 399, image: "home4.jpg" },
];

// Cart array
let cart = [];

// Add item to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push(product);
        alert(`${product.name} has been added to your cart!`);
        updateCartCount();
    }
}

// Update cart count display
function updateCartCount() {
    const cartCount = document.querySelector('.nav-cart p');
    cartCount.textContent = `Cart (${cart.length})`;
}

// Handle search
function handleSearch() {
    const searchInput = document.querySelector('.search-input').value.toLowerCase();
    const results = products.filter(product => product.name.toLowerCase().includes(searchInput));
    console.log("Search Results:", results);
}

// Event listeners
document.querySelector('.srh-icon').addEventListener('click', handleSearch);
document.querySelectorAll('.img1').forEach((img, index) => {
    img.addEventListener('click', () => addToCart(products[index].id));
});

// Initial cart count update
updateCartCount();