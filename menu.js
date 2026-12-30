function getTemplate(id) {
    return document.getElementById(id)
        .content.firstElementChild.cloneNode(true);
}

function renderMenu() {
    let menu = document.getElementById("menu");
    let slider = document.getElementById("categorySlider");

    menu.innerHTML = "";
    slider.innerHTML = "";

    for (let i = 0; i < categories.length; i++) {
        menu.appendChild(
            renderCategory(categories[i], i)
        );

        slider.appendChild(
            renderButton(categories[i], i)
        );
    }
}

function renderCategory(category, index) {
    let section = getTemplate("categoryTemplate");

    section.id = "category-" + index;

    section.querySelector("h2").textContent =
        category.name;

    section.querySelector("img").src =
        category.image;

    section.querySelector("img").alt =
        category.name;

    for (let item of category.items) {
        section.querySelector(".category-dishes")
            .appendChild(renderItem(item));
    }

    return section;
}

function renderButton(category, index) {
    let button = getTemplate("sliderTemplate");

    button.textContent = category.name;

    if (index === 0) {
        button.classList.add("active");
    }

    button.onclick = function() {
        scrollToCategory(index);
    };

    return button;
}

function renderItem(item) {
    let row = getTemplate("itemTemplate");

    row.querySelector("h3").textContent =
        item.name;

    row.querySelector(".description").textContent =
        item.description;

    row.querySelector(".price").textContent =
        Number(item.price).toFixed(2) + " €";

    row.querySelector("img").src = item.image;
    row.querySelector("img").alt = item.name;

    setupButtons(row, item);

    return row;
}

function setupButtons(row, item) {
    let buttons = row.querySelectorAll("button");

    setTrashIcon(buttons[0]);

    buttons[0].setAttribute(
        "aria-label",
        "Artikel entfernen"
    );

    buttons[0].disabled = !basket.some(
        entry => entry.name === item.name
    );

    buttons[0].onclick = function() {
        remove(item.name);
    };

    buttons[1].onclick = function() {
        add(item.name, item.price);
    };
}

function scrollToCategory(index) {
    let category = document.getElementById(
        "category-" + index
    );

    if (!category) return;

    category.scrollIntoView({
        behavior: "smooth"
    });

    let buttons = document.querySelectorAll(
        "#categorySlider button"
    );

    for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.toggle(
            "active",
            i === index
        );
    }
}

document.addEventListener("DOMContentLoaded", renderMenu);
