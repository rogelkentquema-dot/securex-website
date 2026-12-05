const root = document.documentElement;
const themeButton = document.getElementById("theme");

function setTheme(dark) {
    root.classList.toggle("dark", dark);
    themeButton.textContent = dark ? "Light mode" : "Dark mode";
}

let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
setTheme(saved === "dark");

themeButton.addEventListener("click", function () {
    const dark = !root.classList.contains("dark");
    setTheme(dark);
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
});

// Fade sections in as they scroll into view
if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.remove("hidden");
                observer.unobserve(entry.target);
            }
        });
    });
    document.querySelectorAll("section.introduction").forEach(function (section) {
        if (section.getBoundingClientRect().top > window.innerHeight) {
            section.classList.add("hidden");
            observer.observe(section);
        }
    });
}
