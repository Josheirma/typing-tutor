const keys = [
    // Letters (lowercase)
    { key: "a" }, { key: "b" }, { key: "c" }, { key: "d" }, { key: "e" }, { key: "f" }, { key: "g" },
    { key: "h" }, { key: "i" }, { key: "j" }, { key: "k" }, { key: "l" }, { key: "m" }, { key: "n" },
    { key: "o" }, { key: "p" }, { key: "q" }, { key: "r" }, { key: "s" }, { key: "t" }, { key: "u" },
    { key: "v" }, { key: "w" }, { key: "x" }, { key: "y" }, { key: "z" },
    // Letters (uppercase)
    { key: "A" }, { key: "B" }, { key: "C" }, { key: "D" }, { key: "E" }, { key: "F" }, { key: "G" },
    { key: "H" }, { key: "I" }, { key: "J" }, { key: "K" }, { key: "L" }, { key: "M" }, { key: "N" },
    { key: "O" }, { key: "P" }, { key: "Q" }, { key: "R" }, { key: "S" }, { key: "T" }, { key: "U" },
    { key: "V" }, { key: "W" }, { key: "X" }, { key: "Y" }, { key: "Z" },
    // Digits
    { key: "0" }, { key: "1" }, { key: "2" }, { key: "3" }, { key: "4" },
    { key: "5" }, { key: "6" }, { key: "7" }, { key: "8" }, { key: "9" },
    // Printable symbols
    { key: "!" }, { key: '"' }, { key: "#" }, { key: "$" }, { key: "%" },
    { key: "&" }, { key: "'" }, { key: "(" }, { key: ")" }, { key: "*" }, { key: "+" },
    { key: "," }, { key: "-" }, { key: "." }, { key: "/" }, { key: ":" }, { key: ";" },
    { key: "<" }, { key: "=" }, { key: ">" }, { key: "?" }, { key: "@" }, { key: "[" },
    { key: "\\" }, { key: "]" }, { key: "^" }, { key: "_" }, { key: "`" }, { key: "{" },
    { key: "|" }, { key: "}" }, { key: "~" }
];
// // Common control/navigation keys
// { key: "Enter" }, { key: "Escape" }, { key: "Backspace" }, { key: "Tab" },
// { key: "Shift" }, { key: "Control" }, { key: "Alt" }, { key: "Meta" },
// { key: "ArrowUp" }, { key: "ArrowDown" }, { key: "ArrowLeft" }, { key: "ArrowRight" },
// { key: "Space" } // for completeness
let arrOfChosenTextboxes = [];
const checkboxes = document.querySelectorAll('.checkboxes');
export function createLetterList() {
    const wrapper = document.getElementById("wrapper");
    if (!wrapper)
        return;
    // ONE div container for all pairs
    const listItem = document.getElementById("listItem");
    //listItem.className = "listItem"; // grid container
    // Loop through items
    keys.forEach((obj, i) => {
        // Container for one label + radio pair
        const pair = document.createElement("div");
        pair.className = "pair";
        // Label first
        const label = document.createElement("label");
        label.htmlFor = `char-${i}`;
        label.textContent = obj.key;
        // Radio second
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.name = "character";
        checkbox.id = `${obj.key}`;
        checkbox.className = "checkboxes";
        ///
        checkbox.addEventListener('change', () => {
            if (checkbox.checked) {
                if (arrOfChosenTextboxes.length > 9) {
                    checkbox.checked = false;
                    console.log(arrOfChosenTextboxes);
                    localStorage.setItem("checkMarksMArked", JSON.stringify(arrOfChosenTextboxes));
                    return;
                }
                else {
                    arrOfChosenTextboxes.push(checkbox.id);
                    console.log(arrOfChosenTextboxes);
                    localStorage.setItem("checkMarksMArked", JSON.stringify(arrOfChosenTextboxes));
                }
            }
            //is now unchecked
            else if (!checkbox.checked) {
                arrOfChosenTextboxes = arrOfChosenTextboxes.filter(checked => checked !== checkbox.id);
                console.log(arrOfChosenTextboxes);
                localStorage.setItem("checkMarksMArked", JSON.stringify(arrOfChosenTextboxes));
            }
        });
        ///
        // Append label + radio to the pair
        pair.appendChild(label);
        pair.appendChild(checkbox);
        // Append the pair to the container div
        listItem.appendChild(pair);
    });
    // Append the container div to wrapper
    //wrapper.appendChild(listItem);
}
//# sourceMappingURL=script2.js.map