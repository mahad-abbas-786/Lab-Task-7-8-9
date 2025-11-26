// Get elements
const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const result = document.getElementById("result");

// Functions
function calculate(operation) {
    const a = Number(num1.value);
    const b = Number(num2.value);

    if (num1.value === "" || num2.value === "") {
        result.textContent = "Result: Enter both numbers!";
        return;
    }

    let answer = 0;

    if (operation === "add") answer = a + b;
    if (operation === "sub") answer = a - b;
    if (operation === "mul") answer = a * b;
    if (operation === "div") answer = b !== 0 ? a / b : "Cannot divide by 0";

    result.textContent = "Result: " + answer;

    console.log("Operation:", operation, "Answer:", answer);
}

// Event Listeners
document.getElementById("addBtn").addEventListener("click", () => calculate("add"));
document.getElementById("subBtn").addEventListener("click", () => calculate("sub"));
document.getElementById("mulBtn").addEventListener("click", () => calculate("mul"));
document.getElementById("divBtn").addEventListener("click", () => calculate("div"));
