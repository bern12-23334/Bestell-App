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
    if (found === false) {
        basket.push({name: name, price: Number(price), qty: 1});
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

function removeItem(index) {
    basket.splice(index, 1);
    showBasket();
}

function clearBasket() {
    basket = [];
    showBasket();
}

function findProduct(name) {
    for (let i = 0; i < categories.length; i++) {
        for (let j = 0; j < categories[i].items.length; j++) {
            if (categories[i].items[j].name === name) {
                return categories[i].items[j];
            }
        }
    }
    return null;
}

function basketTemplate(product, image) {
    return `
        <div class="basket-item">
            <div class="basket-product-info">
                <div class="basket-name"></div>
                <strong class="basket-line-price">${(product.price * product.qty).toFixed(2)} €</strong>
                <div class="basket-controls">
                    <button type="button" aria-label="Eins weniger">−</button>
                    <span>${product.qty}</span>
                    <button type="button" aria-label="Eins mehr">+</button>
                </div>
            </div>
            ${image}
        </div>`;
}

function renderBasket() {
    let basketItems = document.getElementById("basketItems");
    let html = "";
    if (!basketItems) return;
    for (let i = 0; i < basket.length; i++) {
        let source = findProduct(basket[i].name);
        let image = "";
        if (source !== null && source.image) {
            image = `<img class="basket-product-image" alt="">`;
        }
        html += basketTemplate(basket[i], image);
    }
    basketItems.innerHTML = html;
    setupBasketItems(basketItems);
}

function setupBasketItems(basketItems) {
    let items = basketItems.querySelectorAll(".basket-item");
    for (let i = 0; i < items.length; i++) {
        let product = basket[i];
        let buttons = items[i].querySelectorAll("button");
        items[i].querySelector(".basket-name").textContent = product.name;
        buttons[0].addEventListener("click", function() {
            remove(product.name);
        });
        buttons[1].addEventListener("click", function() {
            add(product.name, product.price);
        });
        setupBasketImage(items[i], product);
    }
}

function setupBasketImage(item, product) {
    let image = item.querySelector("img");
    let source = findProduct(product.name);
    if (image && source && source.image) {
        image.addEventListener("error", function() {
            image.remove();
        });
        image.src = source.image.trim();
    }
}

function showBasket() {
    let subtotal = 0;
    let count = 0;
    let delivery = 0;
    for (let i = 0; i < basket.length; i++) {
        subtotal += basket[i].price * basket[i].qty;
        count += basket[i].qty;
    }
    if (basket.length > 0) delivery = 4.99;
    renderBasket();
    updatePrices(subtotal, delivery, count);
    updateBasketBar(count, subtotal + delivery);
    updateBasketButtons(count);
}

function setText(id, value) {
    let element = document.getElementById(id);
    if (element) {
        element.textContent = value;
    }
}

function updatePrices(subtotal, delivery, count) {
    let total = subtotal + delivery;
    setText("subtotal", subtotal.toFixed(2));
    setText("delivery", delivery.toFixed(2));
    setText("total", total.toFixed(2));
    setText("checkoutTotal", total.toFixed(2));
    setText("basketCountLabel", `${count} Artikel`);
    setText("basketCheckoutCount", count);
    setText("basketCheckoutTotal", `${total.toFixed(2)} €`);
}

function updateBasketButtons(count) {
    let checkoutButton = document.querySelector(".basket .checkout-button");
    let clearButton = document.querySelector(".basket .clear-button");
    if (checkoutButton) {
        checkoutButton.disabled = count === 0;
    }
    if (clearButton) {
        clearButton.disabled = count === 0;
    }
}

function setBarState(open) {
    let bar = document.getElementById("basketToggle");
    let action = document.getElementById("basketBarAction");
    if (bar) {
        bar.setAttribute("aria-expanded", String(open));
    }
    if (action) {
        if (open === true) {
            action.innerText = "Schließen ▼";
        } else {
            action.innerText = "Warenkorb ▲";
        }
    }
}

function openBasket() {
    let basketBox = document.querySelector(".basket");
    let backdrop = document.getElementById("basketBackdrop");
    if (basketBox) {
        basketBox.classList.add("open");
        document.body.classList.add("basket-open");
        if (backdrop) {
            backdrop.classList.add("show");
        }
        setBarState(true);
    }
}

function closeBasket() {
    let basketBox = document.querySelector(".basket");
    let backdrop = document.getElementById("basketBackdrop");
    if (basketBox) {
        basketBox.classList.remove("open");
    }
    document.body.classList.remove("basket-open");
    if (backdrop) {
        backdrop.classList.remove("show");
    }
    setBarState(false);
}

function toggleBasket() {
    let basketBox = document.querySelector(".basket");
    if (basketBox) {
        if (basketBox.classList.contains("open")) {
            closeBasket();
        } else {
            openBasket();
        }
    }
}

function updateBasketBar(count, total) {
    setText("basketBarCount", count);
    setText("basketBarTotal", `${total.toFixed(2)} €`);
}

function categoryButtons() {
    let icons = ["🍔", "🍕", "🥙", "🥤"];
    let html = "";
    for (let i = 0; i < categories.length; i++) {
        let icon = "🍽️";
        if (icons[i]) {
            icon = icons[i];
        }
        html += `
            <button type="button" class="basket-icon" data-category="${i}">
                ${icon}
            </button>`;
    }
    return html;
}

function basketBarTemplate() {
    return `
        <nav class="basket-bar" id="basketBar" aria-label="Schnellnavigation">
            <button type="button" class="basket-icon" id="basketToggle"
                aria-label="Warenkorb" aria-expanded="false">
                🛒 <span id="basketBarCount">0</span>
            </button>
            ${categoryButtons()}
        </nav>
        <div class="basket-backdrop" id="basketBackdrop"></div>
    `;
}

function setupBasketBar() {
    let basketBox = document.querySelector(".basket");
    if (!basketBox) return;
    if (document.getElementById("basketBar")) return;
    document.body.insertAdjacentHTML("beforeend", basketBarTemplate());
    basketBox.insertAdjacentHTML("beforeend", `
        <button type="button" class="basket-close" aria-label="Warenkorb schließen">
            &times;
        </button>
    `);
    setupBarButtons();
    setupCloseButtons(basketBox);
}

function setupBarButtons() {
    let basketButton = document.getElementById("basketToggle");
    basketButton.addEventListener("click", function(event) {
        event.stopPropagation();
        toggleBasket();
    });
    let buttons = document.querySelectorAll("#basketBar [data-category]");
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].setAttribute("aria-label", categories[i].name);
        buttons[i].addEventListener("click", function(event) {
            event.preventDefault(); event.stopPropagation();
            closeBasket(); scrollToCategory(i);
        });
    }
}

function setupCloseButtons(basketBox) {
    let backdrop = document.getElementById("basketBackdrop");
    let closeButton = basketBox.querySelector(".basket-close");
    backdrop.addEventListener("click", function() {
        closeBasket();
    });
    closeButton.addEventListener("click", function() {
        closeBasket();
    });
    document.addEventListener("keydown", function(event) {
        if (event.key === "Escape") {
            closeBasket();
        }
    });
}

document.addEventListener("DOMContentLoaded", function() {
    setupBasketBar();
    showBasket();
});