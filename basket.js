let basket = [];

function findBasketItem(name) {
    for (let i = 0; i < basket.length; i++) {
        if (basket[i].name === name) {
            return basket[i];
        }
    }
    return null;
}

function add(name, price) {
    let item = findBasketItem(name);
    if (item) {
        item.qty++;
    } else {
        basket.push({ name: name, price: price, qty: 1 });
    }
    showBasket();
}

function remove(name) {
    let item = findBasketItem(name);
    if (item) {
        item.qty--;
        if (item.qty === 0) {
            removeAll(name);
        } else {
            showBasket();
        }
    }
}

function removeAll(name) {
    for (let i = 0; i < basket.length; i++) {
        if (basket[i].name === name) {
            basket.splice(i, 1);
            break;
        }
    }
    showBasket();
}

function clearBasket() {
    basket = [];
    showBasket();
}

function findProduct(name) {
    for (let category of categories) {
        for (let item of category.items) {
            if (item.name === name) {
                return item;
            }
        }
    }
    return null;
}

function setText(id, text) {
    document.getElementById(id).textContent = text;
}

function setTrashIcon(button) {
    button.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7"/>
        </svg>
    `;
}

function renderItemImage(row, item) {
    let product = findProduct(item.name);
    let image = row.querySelector("img");
    if (product && product.image) {
        image.src = product.image.trim();
        image.alt = item.name;
        image.onerror = function () {
            image.remove();
        };
    } else {
        image.remove();
    }
}

function setBasketItemText(row, item) {
    let price = item.price * item.qty;
    row.querySelector(".basket-name").textContent = item.name;
    row.querySelector(".basket-line-price").textContent =
        price.toFixed(2) + " €";
    row.querySelector(".basket-controls span").textContent = item.qty;
}

function createTrashButton(item) {
    let button = document.createElement("button");
    button.className = "trash-all-button";
    button.type = "button";
    button.setAttribute("aria-label", "Alle Exemplare löschen");
    setTrashIcon(button);
    button.onclick = function () {
        removeAll(item.name);
    };
    return button;
}

function setupBasketButtons(row, item) {
    let buttons = row.querySelectorAll(".basket-controls button");
    buttons[0].onclick = function () {
        remove(item.name);
    };
    buttons[1].onclick = function () {
        add(item.name, item.price);
    };
    setupTrashButton(row, item, buttons[0]);
}

function setupTrashButton(row, item, button) {
    if (item.qty === 1) {
        setTrashIcon(button);
        button.setAttribute("aria-label", "Artikel löschen");
    } else {
        button.textContent = "−";
        button.setAttribute("aria-label", "Menge reduzieren");
        row.classList.add("has-trash-all");
        row.appendChild(createTrashButton(item));
    }
}

function renderBasketItem(item) {
    let row = getTemplate("basketItemTemplate");
    setBasketItemText(row, item);
    renderItemImage(row, item);
    setupBasketButtons(row, item);
    return row;
}

function calculateSubtotal() {
    let subtotal = 0;
    for (let item of basket) {
        subtotal += item.price * item.qty;
    }
    return subtotal;
}

function calculateCount() {
    let count = 0;
    for (let item of basket) {
        count += item.qty;
    }
    return count;
}

function calculateDelivery() {
    if (basket.length > 0) {
        return 4.99;
    }
    return 0;
}

function renderBasketItems() {
    let container = document.getElementById("basketItems");
    container.innerHTML = "";
    for (let item of basket) {
        container.appendChild(renderBasketItem(item));
    }
}

function updatePrices() {
    let subtotal = calculateSubtotal();
    let delivery = calculateDelivery();
    let total = subtotal + delivery;
    setText("subtotal", subtotal.toFixed(2));
    setText("delivery", delivery.toFixed(2));
    setText("total", total.toFixed(2));
    setText("basketCheckoutTotal", total.toFixed(2) + " €");
}

function updateCount() {
    let count = calculateCount();
    setText("basketCountLabel", count + " Artikel");
    setText("basketCheckoutCount", count);
    setText("basketBarCount", count);
    updateBasketButtonState(count);
}

function updateBasketButtonState(count) {
    let checkoutButton = document.querySelector(".basket .checkout-button");
    let clearButton = document.querySelector(".basket .clear-button");
    checkoutButton.disabled = count === 0;
    clearButton.disabled = count === 0;
}

function showBasket() {
    renderBasketItems();
    updatePrices();
    updateCount();
    updateMenuTrashButtons();
}

function openBasket() {
    document.querySelector(".basket").classList.add("open");
    document.getElementById("basketBackdrop").classList.add("show");
    document.body.classList.add("basket-open");
    document.getElementById("basketToggle").setAttribute("aria-expanded", "true");
}

function closeBasket() {
    document.querySelector(".basket").classList.remove("open");
    document.getElementById("basketBackdrop").classList.remove("show");
    document.body.classList.remove("basket-open");
    document.getElementById("basketToggle").setAttribute("aria-expanded", "false");
}

function isBasketOpen() {
    let basketElement = document.querySelector(".basket");
    return basketElement.classList.contains("open");
}

function toggleBasket() {
    if (isBasketOpen()) {
        closeBasket();
    } else {
        openBasket();
    }
}

function updateMenuTrashButtons() {
    let rows = document.querySelectorAll(".menu-item");
    for (let row of rows) {
        let name = row.querySelector("h3").textContent;
        let button = row.querySelector(".quantity-buttons button");
        button.disabled = !findBasketItem(name);
    }
}
