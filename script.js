let display = document.getElementById("display");
let historyList = document.getElementById("historyList");

// input
function append(value) {
    display.value += value;
}

function clearAll() {
    display.value = "";
}

function deleteOne() {
    display.value = display.value.slice(0, -1);
}

// calculate + history
function calculate() {
    try {
        let result = eval(display.value);
        addHistory(display.value + " = " + result);
        display.value = result;
    } catch {
        display.value = "Error";
    }
}

function addHistory(item) {
    let li = document.createElement("li");
    li.textContent = item;
    historyList.prepend(li);
}

// dark/light mode
function toggleTheme() {
    document.body.classList.toggle("light");

    let btn = document.getElementById("themeBtn");

    if (document.body.classList.contains("light")) {
        btn.innerHTML = "☀️";
    } else {
        btn.innerHTML = "🌙";
    }
}

// keyboard support
document.addEventListener("keydown", (e) => {
    if (!isNaN(e.key) || "+-*/.".includes(e.key)) {
        append(e.key);
    }

    if (e.key === "Enter") calculate();
    if (e.key === "Backspace") deleteOne();
});