const phone = window.matchMedia("(max-width: 600px)");
document.documentElement.classList.add("js");

/* ---------- Mobile menu ---------- */
const topBar = document.querySelector(".sectionA-1A");
const nav = document.querySelector(".sectionA-1B");

const toggle = document.createElement("button");
toggle.type = "button";
toggle.className = "menu-toggle";
toggle.innerHTML = '<span class="material-symbols-outlined"></span>';
topBar.prepend(toggle);

function setMenu(open) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    toggle.firstElementChild.textContent = open ? "close" : "menu";
}

toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
});
document.addEventListener("click", (e) => {
    if (!nav.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
});
setMenu(false);

/* ---------- Footer accordion ---------- */
const footerButtons = [];

document.querySelectorAll(".fatima").forEach((group) => {
    const heading = group.querySelector("h3");
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = heading.textContent;
    heading.replaceChildren(button);
    footerButtons.push(button);

    button.addEventListener("click", () => {
        const open = group.classList.toggle("open");
        button.setAttribute("aria-expanded", open);
    });
});

/* ---------- Fewer thumbnails on phones ---------- */
const thumbRows = [...document.querySelectorAll(".gallerySmall")].map((row) => {
    const thumbs = [...row.querySelectorAll(".smallimage:not(.four)")];
    const label = row.querySelector(".four p");
    return { thumbs, label, extra: label ? parseInt(label.textContent, 10) : 0 };
});

/* ---------- Apply on load and when the screen size changes ---------- */
function update() {
    const small = phone.matches;

    thumbRows.forEach(({ thumbs, label, extra }) => {
        thumbs.forEach((thumb, i) => thumb.classList.toggle("thumb-hidden", small && i >= 3));
        const hidden = small ? Math.max(thumbs.length - 3, 0) : 0;
        if (label) label.textContent = "+" + (extra + hidden);
    });

    footerButtons.forEach((button) => {
        button.disabled = !small;
        const open = button.closest(".fatima").classList.contains("open");
        if (small) button.setAttribute("aria-expanded", open);
        else button.removeAttribute("aria-expanded");
    });

    if (!small) setMenu(false);
}

phone.addEventListener("change", update);
update();