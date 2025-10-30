const display = document. getElementById("display");
const buttons = document. querySelectorAll("button")

let currentinput = "";

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (value === "CE") {
            
        display.textContent = "0";
        currentinput = "";
    } else if (value === "=") {
            try {
                  let result = eval(currentinput);
                  display.textContent = result;
             } catch {
                 display.textContent = "Error";
                 currentinput = "";
            }
         }else {
             if (display.textContent === "0") {
                 currentinput = value;
             } else {
                  currentinput += value;
              }
             display.textContent = currentinput;
        }              
    })
});