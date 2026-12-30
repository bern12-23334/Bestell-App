function navigateCategory(index) {
    closeBasket();
    scrollToCategory(index);
}

function handleKeydown(event) {
    if (event.key === "Escape") {
        if (isCheckoutOpen()) {
            closeCheckout();
        } else {
            closeBasket();
        }
    }
}

function setupEvents() {
    document.addEventListener("keydown", handleKeydown);
    let screen = window.matchMedia("(max-width: 768px)");
    screen.addEventListener("change", closeBasket);
}

function init() {
    renderMenu();
    showBasket();
    setupEvents();
}

function startApp() {
    document.addEventListener("DOMContentLoaded", init);
}

startApp();

