
const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let expression = "";

// Button Click Events
buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.innerText;

        // Clear
        if (value === "C") {
            expression = "";
            display.value = "";
        }

        // Backspace
        else if (value === "←") {
            expression = expression.slice(0, -1);
            display.value = expression;
        }

        // Equal
        else if (value === "=") {

            try {

                expression = eval(expression).toString();
                display.value = expression;

            } catch {

                display.value = "Error";
                expression = "";
            }
        }

        // Normal Input
        else {
            expression += value;
            display.value = expression;
        }

    });

});

// Keyboard Input
document.addEventListener("keydown", (event) => {

    const key = event.key;

    // Numbers and Operators
    if (
        (key >= "0" && key <= "9") ||
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "." ||
        key === "%"
    ) {

        expression += key;
        display.value = expression;

    }

    // Enter = Calculate
    else if (key === "Enter") {

        try {

            expression = eval(expression).toString();
            display.value = expression;

        } catch {

            display.value = "Error";
            expression = "";
        }

    }

    // Backspace
    else if (key === "Backspace") {

        expression = expression.slice(0, -1);
        display.value = expression;

    }

    // Escape = Clear
    else if (key === "Escape") {

        expression = "";
        display.value = "";
    }

});