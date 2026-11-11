
 let basket = [];
 
function add(name, price) {
    let found = false;
 
    for (let i = 0; i < basket.length; i++) {
        if (basket[i].name === name) {
            basket[i].qty++;
            found = true;
            break;
        }
    }
 
    if (!found) {
        basket.push({
            name: name,
            price: Number(price),
            qty: 1
        });
    }
 
    showBasket();
}
 
function remove(name) {
    for (let i = 0; i < basket.length; i++) {
        if (basket[i].name === name) {
            basket[i].qty--;
 
            if (basket[i].qty <= 0) {
                basket.splice(i, 1);
            }
 
            break;
        }
    }
 
    showBasket();
}
 
/* NEU: entfernt ein Produkt komplett aus dem Warenkorb */
function removeItem(index) {
    basket.splice(index, 1);
    showBasket();
}
 
function clearBasket() {
    basket.length = 0;
    showBasket();
}
 
function showBasket() {
 
    const basketItems = document.getElementById("basketItems");
    const subtotalElement = document.getElementById("subtotal");
    const totalElement = document.getElementById("total");
    const deliveryElement = document.getElementById("delivery");
    const checkoutTotal = document.getElementById("checkoutTotal");
 
    let subtotal = 0;
 
    if (basketItems) {
        basketItems.innerHTML = "";
 
        basket.forEach((product, index) => {
 
            subtotal += product.price * product.qty;
 
            const item = document.createElement("div");
            item.className = "basket-item";
 
            item.innerHTML = `
                <div class="basket-name">
                    ${product.name}
                    <small>${product.price.toFixed(2)} € / Stück</small>
                </div>
 
                <div class="basket-controls">
 
                    <button
                        type="button"
                        aria-label="Eins weniger"
                        onclick="remove('${product.name}')">
                        −
                    </button>
 
                    <span>${product.qty}</span>
 
                    <button
                        type="button"
                        aria-label="Eins mehr"
                        onclick="add('${product.name}', ${product.price})">
                        +
                    </button>
 
                    <strong>
                        ${(product.price * product.qty).toFixed(2)} €
                    </strong>
 
                    <button
                        type="button"
                        class="remove-item-button"
                        aria-label="Produkt entfernen"
                        title="Produkt entfernen"
                        onclick="removeItem(${index})">
                        ✕
                    </button>
 
                </div>
            `;
 
            basketItems.appendChild(item);
        });
    }
 
    const delivery = basket.length > 0 ? 4.99 : 0;
 
    const total = subtotal + delivery;
 
    if (subtotalElement) {
        subtotalElement.innerText = subtotal.toFixed(2);
    }
 
    if (deliveryElement) {
        deliveryElement.innerText = delivery.toFixed(2);
    }
 
    if (totalElement) {
        totalElement.innerText = total.toFixed(2);
    }
 
    if (checkoutTotal) {
        checkoutTotal.innerText = total.toFixed(2);
    }
 
    const count = basket.reduce((sum, product) => sum + product.qty, 0);
    updateBasketBar(count, total);
}
 
/* =========================================================
   NEU: Untere Leiste (Footer) – Klick öffnet den Warenkorb
   ========================================================= */
 
function setBarState(open) {
    const bar = document.getElementById("basketBar");
    const action = document.getElementById("basketBarAction");
 
    if (bar) bar.setAttribute("aria-expanded", open ? "true" : "false");
    if (action) action.innerText = open ? "Schließen ▼" : "Warenkorb ▲";
}
 
function openBasket() {
    const basketBox = document.querySelector(".basket");
    if (!basketBox) return;
 
    basketBox.classList.add("open");
    document.body.classList.add("basket-open");
 
    const backdrop = document.getElementById("basketBackdrop");
    if (backdrop) backdrop.classList.add("show");
 
    setBarState(true);
}
 
function closeBasket() {
    const basketBox = document.querySelector(".basket");
    if (basketBox) basketBox.classList.remove("open");
 
    document.body.classList.remove("basket-open");
 
    const backdrop = document.getElementById("basketBackdrop");
    if (backdrop) backdrop.classList.remove("show");
 
    setBarState(false);
}
 
function toggleBasket() {
    const basketBox = document.querySelector(".basket");
    if (basketBox && basketBox.classList.contains("open")) {
        closeBasket();
    } else {
        openBasket();
    }
}
 
function updateBasketBar(count, total) {
    const countElement = document.getElementById("basketBarCount");
    const totalElement = document.getElementById("basketBarTotal");
 
    if (countElement) {
        countElement.innerText = count === 0 ? "Warenkorb leer" : count + " Artikel";
    }
 
    if (totalElement) {
        totalElement.innerText = total.toFixed(2) + " €";
    }
}
 
function setupBasketBar() {
    const basketBox = document.querySelector(".basket");
    if (!basketBox || document.getElementById("basketBar")) return;
 
    /* Untere Leiste (ganze Leiste ist klickbar) */
    const bar = document.createElement("button");
    bar.type = "button";
    bar.className = "basket-bar";
    bar.id = "basketBar";
    bar.setAttribute("aria-expanded", "false");
    bar.innerHTML = `
        <span class="basket-bar-info">
            <span id="basketBarCount">Warenkorb leer</span>
            <strong id="basketBarTotal">0.00 €</strong>
        </span>
        <span class="basket-bar-action" id="basketBarAction">Warenkorb ▲</span>
    `;
    bar.addEventListener("click", toggleBasket);
    document.body.appendChild(bar);
 
    /* Abgedunkelter Hintergrund */
    const backdrop = document.createElement("div");
    backdrop.className = "basket-backdrop";
    backdrop.id = "basketBackdrop";
    backdrop.addEventListener("click", closeBasket);
    document.body.appendChild(backdrop);
 
    /* Schließen-Button im Warenkorb */
    const closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.className = "basket-close";
    closeButton.setAttribute("aria-label", "Warenkorb schließen");
    closeButton.innerHTML = "&times;";
    closeButton.addEventListener("click", closeBasket);
    basketBox.appendChild(closeButton);
 
    /* Escape schließt den Warenkorb */
    document.addEventListener("keydown", function(event) {
        if (event.key === "Escape") closeBasket();
    });
}
 
document.addEventListener("DOMContentLoaded", function() {
    setupBasketBar();
    showBasket();
});
 
