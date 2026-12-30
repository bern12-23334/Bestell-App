function navigateCategory(index) {
    closeBasket();
    scrollToCategory(index);
}

function handleKeydown(event) {
    if (event.key === "Escape") {
        if (document.getElementById("checkoutOverlay")) {
            closeCheckout();
        } else {
            closeBasket();
        }
    }
}

function init() {
    renderMenu();
    showBasket();

    document.addEventListener("keydown", handleKeydown);

    window.matchMedia("(max-width: 768px)")
        .addEventListener("change", closeBasket);
}

document.addEventListener("DOMContentLoaded", init);

