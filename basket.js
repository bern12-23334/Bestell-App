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

function removeItem(index) {
    basket.splice(index, 1);
    showBasket();
}

function clearBasket() {
    basket = [];
    showBasket();
}

function showBasket() {
    let basketItems = document.getElementById("basketItems");
    let subtotalElement = document.getElementById("subtotal");
    let totalElement = document.getElementById("total");
    let deliveryElement = document.getElementById("delivery");
    let checkoutTotal = document.getElementById("checkoutTotal");

    let subtotal = 0;
    let count = 0;

    if (basketItems) {
        basketItems.innerHTML = "";

        for (let i = 0; i < basket.length; i++) {
            let product = basket[i];
            let price = product.price * product.qty;

            subtotal = subtotal + price;

            let item = document.createElement("div");
            item.className = "basket-item";

            let source = null;

            for (let j = 0; j < categories.length; j++) {
                for (let k = 0; k < categories[j].items.length; k++) {
                    if (categories[j].items[k].name === product.name) {
                        source = categories[j].items[k];
                        break;
                    }
                }

                if (source !== null) {
                    break;
                }
            }

            item.innerHTML = `
                <div class="basket-product-info">
                    <div class="basket-name"></div>
                    <strong class="basket-line-price"></strong>

                    <div class="basket-controls">
                        <button type="button" aria-label="Eins weniger">−</button>
                        <span></span>
                        <button type="button" aria-label="Eins mehr">+</button>
                    </div>
                </div>
            `;

            item.querySelector(".basket-name").textContent = product.name;

            item.querySelector(".basket-line-price").textContent = price.toFixed(2) + " €";

            item.querySelector(".basket-controls span").textContent = product.qty;

            let buttons = item.querySelectorAll("button");

            buttons[0].addEventListener("click", function() {
                remove(product.name);
            });

            buttons[1].addEventListener("click", function() {
                add(product.name, product.price);
            });

            if (source !== null && source.image) {
                let image = document.createElement("img");

                image.className = "basket-product-image";
                image.src = source.image.trim();
                image.alt = "";

                image.addEventListener("error", function() {
                    image.remove();
                });

                item.appendChild(image);
            }

            basketItems.appendChild(item);
        }
    }

    for (let i = 0; i < basket.length; i++) {
        count = count + basket[i].qty;
    }

    let delivery = 0;

    if (basket.length > 0) {
        delivery = 4.99;
    }

    let total = subtotal + delivery;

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

    updateBasketBar(count, total);

    let countLabel = document.getElementById("basketCountLabel");
    let checkoutCount = document.getElementById("basketCheckoutCount");
    let checkoutPrice = document.getElementById("basketCheckoutTotal");

    if (countLabel) {
        countLabel.textContent = count + " Artikel";
    }

    if (checkoutCount) {
        checkoutCount.textContent = count;
    }

    if (checkoutPrice) {
        checkoutPrice.textContent = total.toFixed(2) + " €";
    }

    let checkoutButton = document.querySelector(".basket .checkout-button");
    let clearButton = document.querySelector(".basket .clear-button");

    if (checkoutButton) {
        if (count === 0) {
            checkoutButton.disabled = true;
        } else {
            checkoutButton.disabled = false;
        }
    }

    if (clearButton) {
        if (count === 0) {
            clearButton.disabled = true;
        } else {
            clearButton.disabled = false;
        }
    }
}

function setBarState(open) {
    let bar = document.getElementById("basketToggle");
    let action = document.getElementById("basketBarAction");

    if (bar) {
        if (open === true) {
            bar.setAttribute("aria-expanded", "true");
        } else {
            bar.setAttribute("aria-expanded", "false");
        }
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
    let countElement = document.getElementById("basketBarCount");
    let totalElement = document.getElementById("basketBarTotal");

    if (countElement) {
        countElement.innerText = count;
    }

    if (totalElement) {
        totalElement.innerText = total.toFixed(2) + " €";
    }
}

function setupBasketBar() {
    let basketBox = document.querySelector(".basket");

    if (!basketBox) {
        return;
    }

    if (document.getElementById("basketBar")) {
        return;
    }

    let bar = document.createElement("nav");

    bar.className = "basket-bar";
    bar.id = "basketBar";
    bar.setAttribute("aria-label", "Schnellnavigation");

    let basketButton = document.createElement("button");

    basketButton.type = "button";
    basketButton.className = "basket-icon";
    basketButton.id = "basketToggle";

    basketButton.setAttribute("aria-label", "Warenkorb");
    basketButton.setAttribute("aria-expanded", "false");

    basketButton.innerHTML = '🛒 <span id="basketBarCount">0</span>';

    basketButton.addEventListener("click", function(event) {
        event.stopPropagation();
        toggleBasket();
    });

    bar.appendChild(basketButton);

    let icons = ["🍔", "🍕", "🥙", "🥤"];

    for (let i = 0; i < categories.length; i++) {
        let button = document.createElement("button");

        button.type = "button";
        button.className = "basket-icon";

        button.setAttribute("data-category", i);
        button.setAttribute("aria-label", categories[i].name);

        if (icons[i]) {
            button.innerText = icons[i];
        } else {
            button.innerText = "🍽️";
        }

        button.addEventListener("click", function(event) {
            event.preventDefault();
            event.stopPropagation();

            closeBasket();
            scrollToCategory(i);
        });

        bar.appendChild(button);
    }

    document.body.appendChild(bar);

    let backdrop = document.createElement("div");

    backdrop.className = "basket-backdrop";
    backdrop.id = "basketBackdrop";

    backdrop.addEventListener("click", function() {
        closeBasket();
    });

    document.body.appendChild(backdrop);

    let closeButton = document.createElement("button");

    closeButton.type = "button";
    closeButton.className = "basket-close";
    closeButton.setAttribute("aria-label", "Warenkorb schließen");
    closeButton.innerHTML = "&times;";

    closeButton.addEventListener("click", function() {
        closeBasket();
    });

    basketBox.appendChild(closeButton);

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