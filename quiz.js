const questions = [
    { q: "Which is the strongest password?", a: ["John2005!", "orbit-mango-ladder-cactus", "P@ssw0rd"], right: 1, why: "It is long and avoids personal details and common patterns. Do not reuse this published example." },
    { q: "Should you reuse one password on many sites?", a: ["Yes, if it is strong", "No, use a unique one for each"], right: 1, why: "One leak could expose every account that shares it." },
    { q: "Which pair is true MFA?", a: ["Password and PIN", "Password and security key", "Two passwords"], right: 1, why: "It combines something you know with something you have." },
    { q: "Someone asks for your verification code. What do you do?", a: ["Send it quickly", "Refuse to share it"], right: 1, why: "Codes are for you only." },
    { q: "You get a login approval you did not request.", a: ["Approve it", "Deny it and change your password"], right: 1, why: "Someone may know your password." }
];

const box = document.getElementById("quiz");
let index = 0;
let score = 0;

function add(tag, text, className) {
    const element = document.createElement(tag);
    element.textContent = text;
    if (className) element.className = className;
    box.appendChild(element);
    return element;
}

function show() {
    box.textContent = "";
    if (index === questions.length) {
        add("p", score + " / " + questions.length, "big");
        add("p", score === questions.length ? "🏆 Perfect score!" : "Review the topics and try again.");
        add("button", "Try again", "button").onclick = function () { index = score = 0; show(); };
        return;
    }
    const item = questions[index];
    add("progress", "").max = questions.length;
    box.lastChild.value = index;
    add("p", "Question " + (index + 1) + " of " + questions.length);
    add("h3", item.q);
    const buttons = [];
    const order = item.a.map(function (_, i) { return i; }).sort(function () { return Math.random() - 0.5; });
    order.forEach(function (i) {
        const answer = item.a[i];
        const button = add("button", answer, "answer");
        buttons[i] = button;
        button.onclick = function () {
            if (i === item.right) score++;
            buttons.forEach(function (b) { b.disabled = true; });
            buttons[item.right].classList.add("correct");
            if (i !== item.right) button.classList.add("wrong");
            add("p", (i === item.right ? "Correct! " : "Not quite. ") + item.why).setAttribute("role", "status");
            const next = add("button", "Next", "button");
            next.onclick = function () { index++; show(); };
            next.focus();
        };
    });
}

show();
