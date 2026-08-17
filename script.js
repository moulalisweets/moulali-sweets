let cart = [];

function addToCart(name, price) {

    cart.push({
        name: name,
        price: price
    });

    displayCart();

    alert(name + " added to cart.");
}


function displayCart() {

    let cartItems = document.getElementById("cartItems");
    let cartTotal = document.getElementById("cartTotal");

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty.</p>";
        cartTotal.innerHTML = "Total: Rs. 0";

        return;
    }

    let html = "";
    let total = 0;

    cart.forEach(function(item, index) {

        html += `
            <div class="cart-item">
                <span>${item.name}</span>
                <span>Rs. ${item.price}</span>
            </div>
        `;

        total = total + item.price;
    });

    cartItems.innerHTML = html;

    cartTotal.innerHTML = "Total: Rs. " + total;
}


function clearCart() {

    cart = [];

    displayCart();
}


function goToSweets() {

    document.getElementById("sweets").scrollIntoView({
        behavior: "smooth"
    });
}


function showContact() {

    alert("Please visit Moulali Sweets to place your order.");
}