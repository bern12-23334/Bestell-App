function init() {
    let menu = document.getElementById("menu");
    let slider = document.getElementById("categorySlider");

    if (!menu || !slider) {
        return;
    }

    if (typeof categories === "undefined") {
        return;
    }

    renderMenu();
}

function renderMenu() {
    let menu = document.getElementById("menu");

    let html = "";

    for (let i = 0; i < categories.length; i++) {
        let category = categories[i];

        html += `
            <section class="food-category" id="category-${i}">

                <div class="category-banner">
                    <img src="${category.image}" alt="${category.name}">
                    <h2>${category.name}</h2>
                </div>

                <div class="category-dishes">
        `;

        for (let j = 0; j < category.items.length; j++) {
            let item = category.items[j];
            let price = Number(item.price).toFixed(2);

            html += `
                <article class="menu-item">

                    <div class="menu-info">
                        <h3>${item.name}</h3>

                        <p>${item.description}</p>

                        <p class="price">${price} €</p>

                        <div class="quantity-buttons">

                            <button type="button"
                                onclick="remove('${item.name}')"
                                aria-label="${item.name} entfernen">
                                −
                            </button>

                            <button type="button"
                                onclick="add('${item.name}', ${item.price})"
                                aria-label="${item.name} hinzufügen">
                                +
                            </button>

                        </div>
                    </div>

                    <img src="${item.image}" alt="${item.name}" loading="lazy">

                </article>
            `;
        }

        html += `
                </div>
            </section>
        `;
    }

    menu.innerHTML = html;

    renderCategorySlider();
}

function renderCategorySlider() {
    let slider = document.getElementById("categorySlider");

    let html = "";

    for (let i = 0; i < categories.length; i++) {
        let category = categories[i];
        let active = "";

        if (i === 0) {
            active = "active";
        }

        html += `
            <button type="button"
                class="${active}"
                onclick="scrollToCategory(${i})">
                ${category.name}
            </button>
        `;
    }

    slider.innerHTML = html;
}

function scrollToCategory(index) {
    let target = document.getElementById("category-" + index);

    if (!target) {
        return;
    }

    target.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    let buttons = document.querySelectorAll("#categorySlider button");

    for (let i = 0; i < buttons.length; i++) {
        if (i === index) {
            buttons[i].classList.add("active");
        } else {
            buttons[i].classList.remove("active");
        }
    }
}

document.addEventListener("DOMContentLoaded", init);

