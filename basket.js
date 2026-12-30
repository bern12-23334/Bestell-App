let basket = [];

function add(name, price) {
    for (let item of basket) {
        if (item.name === name) {
            item.qty++;
            showBasket();
            return;
        }
    }

    basket.push({
        name: name,
        price: Number(price),
        qty: 1
    });

    showBasket();
}

function remove(name) {
    for (let i = 0; i < basket.length; i++) {
        if (basket[i].name === name) {
            basket[i].qty--;

            if (basket[i].qty === 0) {
                basket.splice(i, 1);
            }

            break;
        }
    }

    showBasket();
}

function removeAll(name) {
    basket = basket.filter(item => item.name !== name);
    showBasket();
}

function setTrashIcon(button) {
    button.innerHTML = `
        <svg width="18" height="18"
             viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="2"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">
            <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7"/>
        </svg>
    `;
}

function clearBasket() {
    basket = [];
    showBasket();
}

function findProduct(name) {
    for (let category of categories) {
        for (let item of category.items) {
            if (item.name === name) return item;
        }
    }

    return null;
}

function setText(id, value) {
    let element = document.getElementById(id);

    if (element) {
        element.textContent = value;
    }
}

function renderItemImage(row, item) {
    let product = findProduct(item.name);
    let img = row.querySelector("img");

    if (product && product.image) {
        img.onerror = function() {
            img.remove();
        };

        img.src = product.image.trim();
    } else {
        img.remove();
    }
}

function renderBasketItem(item) {
    let row = getTemplate("basketItemTemplate");

    row.querySelector(".basket-name").textContent =
        item.name;

    row.querySelector(".basket-line-price").textContent =
        (item.price * item.qty).toFixed(2) + " €";

    row.querySelector(".basket-controls span").textContent =
        item.qty;

    let buttons = row.querySelectorAll("button");

    buttons[0].onclick = function() {
        remove(item.name);
    };

    buttons[1].onclick = function() {
        add(item.name, item.price);
    };

    if (item.qty === 1) {
        setTrashIcon(buttons[0]);

        buttons[0].setAttribute(
            "aria-label",
            "Artikel löschen"
        );
    } else {
        buttons[0].textContent = "−";

        let trash = document.createElement("button");

        trash.type = "button";
        trash.className = "trash-all-button";
        trash.title = "Alle Exemplare löschen";

        trash.setAttribute(
            "aria-label",
            "Alle Exemplare löschen"
        );

        setTrashIcon(trash);

        trash.onclick = function() {
            removeAll(item.name);
        };

        row.classList.add("has-trash-all");
        row.appendChild(trash);
    }

    renderItemImage(row, item);

    return row;
}

function showBasket() {
    let list = document.getElementById("basketItems");
    let subtotal = 0;
    let count = 0;

    list.innerHTML = "";

    for (let item of basket) {
        subtotal += item.price * item.qty;
        count += item.qty;

        list.appendChild(renderBasketItem(item));
    }

    updatePrices(subtotal, count);
    updateMenuTrashButtons();
}

function updatePrices(subtotal, count) {
    let delivery = 0;

    if (count > 0) {
        delivery = 4.99;
    }

    let total = subtotal + delivery;

    setText("subtotal", subtotal.toFixed(2));
    setText("delivery", delivery.toFixed(2));
    setText("total", total.toFixed(2));

    setText(
        "basketCheckoutTotal",
        total.toFixed(2) + " €"
    );

    updateCount(count);
}

function updateCount(count) {
    setText("basketCountLabel", count + " Artikel");
    setText("basketCheckoutCount", count);
    setText("basketBarCount", count);

    document.querySelector(".checkout-button").disabled =
        count === 0;

    document.querySelector(".clear-button").disabled =
        count === 0;
}

function setBasket(open) {
    document.querySelector(".basket")
        .classList.toggle("open", open);

    document.getElementById("basketBackdrop")
        .classList.toggle("show", open);

    document.body.classList.toggle("basket-open", open);

    document.getElementById("basketToggle")
        .setAttribute("aria-expanded", open);
}

function openBasket() {
    setBasket(true);
}

function closeBasket() {
    setBasket(false);
}

function toggleBasket() {
    if (document.querySelector(".basket")
        .classList.contains("open")) {
        closeBasket();
    } else {
        openBasket();
    }
}

function updateMenuTrashButtons() {
    document.querySelectorAll(".menu-item").forEach(row => {
        let button = row.querySelector(
            ".quantity-buttons button"
        );

        let name = row.querySelector("h3").textContent;

        if (button) {
            button.disabled = !basket.some(
                item => item.name === name
            );
        }
    });
}

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeBasket();
    }
});

document.addEventListener("DOMContentLoaded", showBasket);
