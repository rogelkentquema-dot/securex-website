let practiceCode = "";
const statusText = document.getElementById("status");

document.getElementById("send").addEventListener("click", function () {
    practiceCode = String(Math.floor(100000 + Math.random() * 900000));
    document.getElementById("code").textContent = practiceCode;
    statusText.textContent = "Practice code created.";
});

document.getElementById("verify").addEventListener("submit", function (event) {
    event.preventDefault();
    const entry = document.getElementById("entry").value.trim();
    if (!practiceCode) {
        statusText.textContent = "Send a practice code first.";
    } else if (entry === practiceCode) {
        statusText.textContent = "✅ Verified! Remember: never share a real code.";
        practiceCode = "";
    } else {
        statusText.textContent = "❌ That code does not match. Try again.";
    }
});
