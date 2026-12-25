const menuButton = document.getElementById("menu-toggle");
const nav = document.getElementById("main-nav");

menuButton.addEventListener("click", function () {
    nav.classList.toggle("active");

    const isOpen = nav.classList.contains("active");
    menuButton.setAttribute("aria-expanded", isOpen);
});