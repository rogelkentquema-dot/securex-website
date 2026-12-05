const input = document.getElementById("passwordInput");
const toggle = document.getElementById("toggle");
const meter = document.getElementById("meter");
const result = document.getElementById("result");

const common = /password|passw0rd|p@ssw0rd|qwerty|123456|abcdef|letmein|iloveyou|admin|welcome|securex/i;

function checkPassword() {
    const value = input.value;
    const checks = {
        length: value.length >= 16,
        common: value.length > 0 && !common.test(value),
        variety: new Set(value).size >= 8
    };

    document.querySelectorAll("#checks li").forEach(function (item) {
        item.classList.toggle("pass", checks[item.dataset.check]);
    });

    let score = 0;
    if (value) {
        score = 1; // Weak
        if (value.length >= 12 && checks.common && new Set(value).size >= 6) score = 2; // Fair
        if (checks.length && checks.common && checks.variety) score = 4; // Strong
    }

    meter.value = score;
    result.textContent = !value ? "Start typing to check."
        : score === 4 ? "Password Strength: Strong"
        : score === 2 ? "Password Strength: Fair. Make it longer."
        : "Password Strength: Weak";
}

input.addEventListener("input", checkPassword);

toggle.addEventListener("click", function () {
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    toggle.textContent = show ? "Hide" : "Show";
    toggle.setAttribute("aria-pressed", show);
});
