// cal.js

// Get the input box element
const inputBox = document.getElementById("inputBox");

// Get all buttons with class "btn"
const buttons = document.querySelectorAll("#btn");

// Store the current input as a string
let inputString = "";

// Loop through each button and assign a click event
buttons.forEach(button => {
    button.addEventListener("click", (e) => {
        const value = e.target.innerText;

        switch (value) {
            case "AC":  // Clear all input
                inputString = "";
                inputBox.value = "";
                break;

            case "DEL": // Delete last character
                inputString = inputString.slice(0, -1);
                inputBox.value = inputString;
                break;

            case "=":   // Evaluate the expression
                try {
                    inputString = eval(inputString).toString();
                    inputBox.value = inputString;
                } catch (error) {
                    inputBox.value = "Error";
                    inputString = "";
                }
                break;

            default:    // Append number or operator
                inputString += value;
                inputBox.value = inputString;
        }
    });
});
