function getTemplate(id) {
    let template = document.getElementById(id);
    return template.content.firstElementChild.cloneNode(true);
}

function renderMenu() {
    let menu = document.getElementById("menu");
    let slider = document.getElementById("categorySlider");
    menu.innerHTML = "";
    slider.innerHTML = "";
    for (let i = 0; i < categories.length; i++) {
        menu.appendChild(renderCategory(categories[i], i));
        slider.appendChild(renderButton(categories[i], i));
    }
}

function renderCategory(category, index) {
    let section = getTemplate("categoryTemplate");
    section.id = "category-" + index;
    section.querySelector("h2").textContent = category.name;
    section.querySelector("img").src = category.image;
    section.querySelector("img").alt = category.name;
    renderCategoryItems(section, category);
    return section;
}

function renderCategoryItems(section, category) {
    let container = section.querySelector(".category-dishes");
    for (let item of category.items) {
        container.appendChild(renderItem(item));
    }
}

function renderButton(category, index) {
    let button = getTemplate("sliderTemplate");
    button.textContent = category.name;
    if (index === 0) {
        button.classList.add("active");
    }
    button.onclick = function () {
        scrollToCategory(index);
    };
    return button;
}

function renderItem(item) {
    let row = getTemplate("itemTemplate");
    setMenuItemText(row, item);
    setMenuItemImage(row, item);
    setupButtons(row, item);
    return row;
}

function setMenuItemText(row, item) {
    row.querySelector("h3").textContent = item.name;
    row.querySelector(".description").textContent = item.description;
    row.querySelector(".price").textContent =
        item.price.toFixed(2) + " €";
}

function setMenuItemImage(row, item) {
    let image = row.querySelector("img");
    image.src = item.image.trim();
    image.alt = item.name;
}

function setupButtons(row, item) {
    let buttons = row.querySelectorAll("button");
    setupRemoveButton(buttons[0], item);
    setupAddButton(buttons[1], item);
}

function setupRemoveButton(button, item) {
    setTrashIcon(button);
    button.disabled = !findBasketItem(item.name);
    button.setAttribute("aria-label", "Artikel entfernen");
    button.onclick = function () {
        remove(item.name);
    };
}

function setupAddButton(button, item) {
    button.setAttribute("aria-label", "Artikel hinzufügen");
    button.onclick = function () {
        add(item.name, item.price);
    };
}

function scrollToCategory(index) {
    let category = document.getElementById("category-" + index);
    if (category) {
        category.scrollIntoView({ behavior: "smooth" });
        updateActiveCategory(index);
    }
}

function updateActiveCategory(index) {
    let buttons = document.querySelectorAll("#categorySlider button");
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove("active");
        if (i === index) {
            buttons[i].classList.add("active");
        }
    }
}
