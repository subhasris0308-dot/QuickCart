
let cart = [];

function addToCart(name, price) {

    let existingProduct = cart.find(
        product => product.name === name
    );

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    displayCart();
}

function displayCart() {

    let cartItems = document.getElementById("cartItems");

    let total = 0;
    let count = 0;

    cartItems.innerHTML = "";

    cart.forEach(function(product, index) {

        count += product.quantity;

        let subtotal = product.price * product.quantity;

        total += subtotal;

        cartItems.innerHTML += `
            <div class="cart-item">
                <h3>${product.name}</h3>

                <p>₹${product.price} × ${product.quantity}</p>

                <button onclick="changeQuantity(${index}, -1)">−</button>

                <span>${product.quantity}</span>

                <button onclick="changeQuantity(${index}, 1)">+</button>

                <button onclick="removeProduct(${index})">Remove</button>

                <p>Subtotal: ₹${subtotal}</p>
            </div>
        `;
    });

    if (cart.length === 0) {
        cartItems.innerHTML = "Your cart is empty!";
    }

    document.getElementById("cartCount").innerText = count;

    document.getElementById("totalAmount").innerText =
        "Total: ₹" + total;
}


function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    displayCart();
}

function removeProduct(index) {

    cart.splice(index, 1);

    displayCart();
}

function clearCart() {

    cart = [];

    displayCart();
}

function searchProducts() {

    let input = document.getElementById("searchInput").value.toLowerCase();

    let products = document.querySelectorAll(".product-card");

    products.forEach(function(product) {

        let productName = product.querySelector("h3").innerText.toLowerCase();

        if (productName.includes(input)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }

    });

}

// Checkout Functionality

document.getElementById("checkoutForm").addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let name = document.getElementById("customerName").value;
    let phone = document.getElementById("phone").value;
    let address = document.getElementById("address").value;

    alert(
        "Order placed successfully!\n\n" +
        "Customer: " + name +
        "\nPhone: " + phone +
        "\nAddress: " + address
    );

    cart = [];

    displayCart();

    document.getElementById("checkoutForm").reset();

});
function filterCategory(category) {

    let products = document.querySelectorAll(".product-card");

    products.forEach(function(product) {

        let productCategory = product.dataset.category;

        if (category === "all" || productCategory === category) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }

    });

}
