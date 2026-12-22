let basket = [];

function add(name, price) {
    for (let item of basket) {
        if (item.name === name) {
            item.qty++;
            showBasket();
            return;
        }
    }
    basket.push({ name: name, price: Number(price), qty: 1 });
    showBasket();
}

function remove(name) {
    for (let i = 0; i < basket.length; i++) {
        if (basket[i].name === name) {
            basket[i].qty--;
            if (basket[i].qty === 0) basket.splice(i, 1);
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
            if (item.name === name) return item;
        }
    }
    return null;
}

function setText(id, value) {
    let element = document.getElementById(id);
    if (element) element.textContent = value;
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
    row.querySelector(".basket-name").textContent = item.name;
    row.querySelector(".basket-line-price").textContent =
        (item.price * item.qty).toFixed(2) + " €";
    row.querySelector(".basket-controls span").textContent = item.qty;

    let buttons = row.querySelectorAll("button");
    buttons[0].onclick = function() { remove(item.name); };
    buttons[1].onclick = function() { add(item.name, item.price); };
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
}

function updatePrices(subtotal, count) {
    let delivery = 0;
    if (count > 0) delivery = 4.99;
    let total = subtotal + delivery;

    setText("subtotal", subtotal.toFixed(2));
    setText("delivery", delivery.toFixed(2));
    setText("total", total.toFixed(2));
    setText("basketCheckoutTotal", total.toFixed(2) + " €");
    updateCount(count);
}

function updateCount(count) {
    setText("basketCountLabel", count + " Artikel");
    setText("basketCheckoutCount", count);
    setText("basketBarCount", count);

    document.querySelector(".checkout-button").disabled = count === 0;
    document.querySelector(".clear-button").disabled = count === 0;
}

function setBasket(open) {
    document.querySelector(".basket").classList.toggle("open", open);
    document.getElementById("basketBackdrop").classList.toggle("show", open);
    document.body.classList.toggle("basket-open", open);
    document.getElementById("basketToggle").setAttribute("aria-expanded", open);
}

function openBasket() {
    setBasket(true);
}

function closeBasket() {
    setBasket(false);
}

function toggleBasket() {
    if (document.querySelector(".basket").classList.contains("open")) {
        closeBasket();
    } else {
        openBasket();
    }
}

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") closeBasket();
});

document.addEventListener("DOMContentLoaded", showBasket);