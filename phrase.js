const words = ("apple river cloud tiger candle forest rocket pillow guitar marble " +
    "island pepper window camel planet button garden silver lantern puzzle " +
    "mango bridge violin turtle comet basket meadow pencil harbor walnut").split(" ");

document.getElementById("generate").addEventListener("click", function () {
    const numbers = crypto.getRandomValues(new Uint32Array(4));
    document.getElementById("phrase").textContent =
        Array.from(numbers, function (n) { return words[n % words.length]; }).join("-");
});
