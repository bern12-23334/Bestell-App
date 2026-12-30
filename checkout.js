function checkout() {
    if (basket.length === 0) return alert("Dein Warenkorb ist leer.");
    if (document.getElementById("checkoutOverlay")) return;
    let overlay = getTemplate("checkoutTemplate");
    document.body.appendChild(overlay);
    setText("checkoutTotal", document.getElementById("total").textContent);
    overlay.style.display = "flex";
    document.body.style.overflow = "hidden";
    overlay.querySelector("input").focus();
}
function submitOrder(event) {
    event.preventDefault(); event.target.querySelector(".order-button").remove(); clearBasket(); setText("orderMessage", "Vielen Dank für Ihre Bestellung!");
}
function closeCheckout() { document.getElementById("checkoutOverlay")?.remove(); document.body.style.overflow = ""; }
