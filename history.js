// ================================================
//      script.js - CALCULATOR LOGIC ONLY
// ================================================

let currentExpression = "";

// -----------------------------------------------
// 1. APPEND value to expression
// -----------------------------------------------
function appendValue(value) {
    const result     = document.getElementById("result");
    const expression = document.getElementById("expression");

    result.classList.remove("error");

    const operators = ["+", "-", "*", "/", "%"];
    const lastChar  = currentExpression.slice(-1);

    // Prevent double operators
    if (operators.includes(value) && operators.includes(lastChar)) {
        currentExpression = currentExpression.slice(0, -1);
    }

    // Prevent starting with operator
    if (currentExpression === "" && operators.includes(value) && value !== "-") {
        return;
    }

    // Prevent double dots
    if (value === ".") {
        const parts    = currentExpression.split(/[\+\-\*\/]/);
        const lastPart = parts[parts.length - 1];
        if (lastPart.includes(".")) return;
    }

    currentExpression += value;
    expression.textContent = formatDisplay(currentExpression);
    result.textContent     = currentExpression;
}

// -----------------------------------------------
// 2. CALCULATE result
// -----------------------------------------------
function calculate() {
    const result     = document.getElementById("result");
    const expression = document.getElementById("expression");

    if (currentExpression === "") return;

    try {
        const expr     = currentExpression;
        let calcResult = eval(currentExpression);

        // Round long decimals
        if (!Number.isInteger(calcResult)) {
            calcResult = parseFloat(calcResult.toFixed(10));
        }

        // ✅ Save to history (from history.js)
        saveToHistory(formatDisplay(expr), calcResult);

        // Show result
        expression.textContent = formatDisplay(expr) + " =";
        result.textContent     = calcResult;
        currentExpression      = calcResult.toString();

    } catch (e) {
        result.textContent = "Error!";
        result.classList.add("error");
        currentExpression = "";
    }
}

// -----------------------------------------------
// 3. CLEAR all
// -----------------------------------------------
function clearAll() {
    currentExpression = "";
    document.getElementById("result").textContent     = "0";
    document.getElementById("expression").textContent = "";
    document.getElementById("result").classList.remove("error");
}

// -----------------------------------------------
// 4. DELETE last character
// -----------------------------------------------
function deleteLast() {
    currentExpression = currentExpression.slice(0, -1);
    const result = document.getElementById("result");
    result.textContent = currentExpression || "0";
    document.getElementById("expression").textContent =
        formatDisplay(currentExpression);
}

// -----------------------------------------------
// 5. FORMAT display symbols
// -----------------------------------------------
function formatDisplay(expr) {
    return expr
        .replace(/\*/g, " × ")
        .replace(/\//g, " ÷ ")
        .replace(/\+/g, " + ")
        .replace(/-/g, " − ")
        .replace(/%/g, " % ");
}

// -----------------------------------------------
// 6. KEYBOARD support
// -----------------------------------------------
document.addEventListener("keydown", (e) => {
    if      (e.key >= "0" && e.key <= "9") appendValue(e.key);
    else if (e.key === "+")                appendValue("+");
    else if (e.key === "-")                appendValue("-");
    else if (e.key === "*")                appendValue("*");
    else if (e.key === "/")              { e.preventDefault(); appendValue("/"); }
    else if (e.key === "%")                appendValue("%");
    else if (e.key === ".")                appendValue(".");
    else if (e.key === "Enter")          { e.preventDefault(); calculate(); }
    else if (e.key === "Backspace")        deleteLast();
    else if (e.key === "Escape")           clearAll();
});