function isCheckoutOpen() {
    let overlay = document.getElementById("checkoutOverlay");
    return overlay !== null;
}

function checkout() {
    if (basket.length === 0) {
        alert("Dein Warenkorb ist leer.");
        return;
    }
    if (!isCheckoutOpen()) {
        openCheckout();
    }
}

function openCheckout() {
    let overlay = getTemplate("checkoutTemplate");
    document.body.appendChild(overlay);
    updateCheckoutTotal();
    overlay.style.display = "flex";
    document.body.style.overflow = "hidden";
    overlay.querySelector("input").focus();
}

function updateCheckoutTotal() {
    let total = calculateSubtotal() + calculateDelivery();
    setText("checkoutTotal", total.toFixed(2));
}

function submitOrder(event) {
    event.preventDefault();
    let form = event.target;
    let button = form.querySelector(".order-button");
    button.remove();
    clearBasket();
    showOrderMessage();
}

function showOrderMessage() {
    setText("orderMessage", "Vielen Dank für Ihre Bestellung!");
}

function closeCheckout() {
    let overlay = document.getElementById("checkoutOverlay");
    if (overlay) {
        overlay.remove();
    }
    document.body.style.overflow = "";
}

function handleCheckoutClick(event, overlay) {
    if (event.target === overlay) {
        closeCheckout();
    }
}
