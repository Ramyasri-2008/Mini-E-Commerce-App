
// 1. Define product data
const products = [
    {id: 1, name: "T-Shirt", price: 499, image: "👕"},
    {id: 2, name: "Shoes", price: 999, image: "👟"},
    {id: 3, name: "Watch", price: 799, image: "⌚"},
    {id: 4, name: "Bag", price: 599, image: "👜"},
    {id: 5, name: "Headphones", price: 1299, image: "🎧"},
    {id: 6, name: "Sunglasses", price: 399, image: "🕶️"},
    {id: 7, name: "Camera", price: 2499, image: "📷"},
    {id: 8, name: "Laptop", price: 39999, image: "💻"}
];

// 2. Load saved cart
let cart = JSON.parse(localStorage.getItem("cart")) || {};

// 3. Display products
function displayProducts() {
    const productContainer = document.getElementById("products");

    productContainer.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image">${product.image}</div>
            <h3>${product.name}</h3>
            <p>${product.price.toLocaleString("en-IN", {
                style: "currency",
                currency: "INR"
            })}</p>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        </div>
    `).join("");
}

// 4. Save cart
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// 5. Add product to cart
function addToCart(id) {
    if (cart[id]) {
        cart[id]++;
    } else {
        cart[id] = 1;
    }

    saveCart();
    displayCart();
}

// 6. Change quantity
function changeQuantity(id, amount) {
    if (!cart[id]) return;

    cart[id] += amount;

    if (cart[id] <= 0) {
        delete cart[id];
    }

    saveCart();
    displayCart();
}

// 7. Remove product
function removeItem(id) {
    delete cart[id];
    saveCart();
    displayCart();
}

// 8. Calculate total
function calculateTotal() {
    const subtotal = products.reduce((sum, product) => {
        return sum + product.price * (cart[product.id] || 0);
    }, 0);

    const delivery = subtotal > 0 ? 50 : 0;

    return {
        subtotal,
        delivery,
        total: subtotal + delivery
    };
}

// 9. Display cart
function displayCart() {
    const cartContainer = document.getElementById("cart");

    const cartProducts = products.filter(product => cart[product.id]);

    if (cartProducts.length === 0) {
        cartContainer.innerHTML = "<p>Your cart is empty!</p>";
    } else {
        cartContainer.innerHTML = cartProducts.map(product => `
            <div class="cart-item">
                <div>
                    <strong>${product.name}</strong>
                    <p>Price: ₹${product.price}</p>
                    <p>Quantity: ${cart[product.id]}</p>
                    <p>Line total: ₹${product.price * cart[product.id]}</p>
                </div>

                <div>
                    <button onclick="changeQuantity(${product.id}, -1)">−</button>
                    <button onclick="changeQuantity(${product.id}, 1)">+</button>
                    <button onclick="removeItem(${product.id})">Remove</button>
                </div>
            </div>
        `).join("");
    }

    const amounts = calculateTotal();

    document.getElementById("total").innerHTML = `
        Subtotal: ₹${amounts.subtotal}<br>
        Delivery: ₹${amounts.delivery}<br>
        Grand Total: ₹${amounts.total}
    `;
}

// 10. Checkout preview
const modal = document.getElementById("checkoutModal");

document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (Object.keys(cart).length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const amounts = calculateTotal();

    document.getElementById("orderDetails").innerHTML = `
        <p>Subtotal: ₹${amounts.subtotal}</p>
        <p>Delivery: ₹${amounts.delivery}</p>
        <h3>Grand Total: ₹${amounts.total}</h3>
        <p>This is a demo checkout. No payment is taken.</p>
    `;

    modal.showModal();
});

// 11. Close checkout
document.getElementById("closeBtn").addEventListener("click", () => {
    modal.close();
});

// 12. Start the application
displayProducts();
displayCart();
