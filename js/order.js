let count = 0;

function updateCartBadge() {
    const cartCountElement = document.getElementById("cart-count");
    if (cartCountElement) {
        cartCountElement.textContent = count;
    }
}

function addToCart() {
    count += 1;
    updateCartBadge();
}

function handleCheckout() {
    if (count === 0) {
        alert("Кошик порожній!");
        return false;
    }

    alert("Замовлення оформлено! Дякуємо за покупку в CoffeeVerse.");
    count = 0;
    updateCartBadge();
    return true;
}

function handleSubmit(e) {
    e.preventDefault();

    if (handleCheckout()) {
        e.target.reset();
    }
}

document.addEventListener("DOMContentLoaded", function () {
    const buyButtons = document.querySelectorAll(".add-to-cart");
    const orderForm = document.getElementById("order-form");

    buyButtons.forEach(function (button) {
        button.addEventListener("click", addToCart);
    });

    if (orderForm) {
        orderForm.addEventListener("submit", handleSubmit);
    }
});
