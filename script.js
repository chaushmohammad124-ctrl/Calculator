const display = document.getElementById("display");
const historyList = document.getElementById("historyList");
const historyPanel = document.getElementById("historyPanel");
const themeBtn = document.getElementById("themeBtn");

let memory = 0;

// Add values to display
function append(value) {
    display.value += value;
}

// Clear display
function clearDisplay() {
    display.value = "";
}

// Delete last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate result
function calculate() {
    if (display.value === "") return;

    try {
        const expression = display.value;
        const result = eval(expression);

        display.value = result;

        const li = document.createElement("li");
        li.textContent = expression + " = " + result;
        historyList.prepend(li);

    } catch {
        display.value = "Error";

        setTimeout(() => {
            display.value = "";
        }, 1000);
    }
}

// Square
function square() {
    if (display.value === "") return;

    let num = Number(display.value);
    display.value = num * num;
}

// Square Root
function squareRoot() {
    if (display.value === "") return;

    let num = Number(display.value);

    if (num < 0) {
        display.value = "Error";
        return;
    }

    display.value = Math.sqrt(num);
}

// Copy Answer
function copyAnswer() {
    navigator.clipboard.writeText(display.value);

    alert("Copied!");
}

// Toggle History
function toggleHistory() {

    if (historyPanel.style.display === "none") {
        historyPanel.style.display = "block";
    } else {
        historyPanel.style.display = "none";
    }

}

// Dark / Light Mode

themeBtn.onclick = function () {

    document.body.classList.toggle("light");

    if(document.body.classList.contains("light")){
        themeBtn.innerHTML="☀️";
    }else{
        themeBtn.innerHTML="🌙";
    }

};

// Memory Functions

function memoryAdd(){
    memory += Number(display.value) || 0;
}

function memorySubtract(){
    memory -= Number(display.value) || 0;
}

function memoryRecall(){
    display.value = memory;
}

function memoryClear(){
    memory = 0;
}

// Keyboard Support

document.addEventListener("keydown",function(e){

    if(!isNaN(e.key) || "+-*/.%".includes(e.key)){
        append(e.key);
    }

    if(e.key==="Enter"){
        e.preventDefault();
        calculate();
    }

    if(e.key==="Backspace"){
        deleteLast();
    }

    if(e.key==="Escape"){
        clearDisplay();
    }

});