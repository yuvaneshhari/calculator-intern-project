// Select display and all buttons
const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

// Store current input
let currentInput = "";

// Loop through each button and add click event
buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;

        // If Clear button is pressed
        if (value === "C") {
            clearDisplay();
            return;
        }

        // If Equals button is pressed
        if (value === "=") {
            calculateResult();
            return;
        }

        // Append value to input and update display
        appendValue(value);
    });
});

/**
 * Appends a value (number/operator) to the input
 */
function appendValue(value) {
    currentInput += value;
    display.value = currentInput;
}

/**
 * Clears the display and resets input
 */
function clearDisplay() {
    currentInput = "";
    display.value = "";
}

/**
 * Calculates the result of the expression
 */
function calculateResult() {
    try {
        // Evaluate the expression
        const result = eval(currentInput);

        // Display result
        display.value = result;
        currentInput = result.toString();
    } catch (error) {
        // Handle invalid expressions
        display.value = "Error";
        currentInput = "";
    }
}
