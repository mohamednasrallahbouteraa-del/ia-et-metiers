const boutonTheme = document.getElementById("theme");

if (localStorage.getItem("theme") === "sombre") {
    document.body.classList.add("sombre");
    boutonTheme.textContent = "☀️ Clair";
}

boutonTheme.addEventListener("click", function () {
    document.body.classList.toggle("sombre");

    if (document.body.classList.contains("sombre")) {
        boutonTheme.textContent = "☀️ Clair";
        localStorage.setItem("theme", "sombre");
    } else {
        boutonTheme.textContent = "🌙 Sombre";
        localStorage.setItem("theme", "clair");
    }
});

const boutonMenu = document.getElementById("hamburger");
const menu = document.querySelector(".navigation ul");

boutonMenu.addEventListener("click", function () {
    menu.classList.toggle("ouvert");

    if (menu.classList.contains("ouvert")) {
        boutonMenu.textContent = "✕";
    } else {
        boutonMenu.textContent = "☰";
    }
});