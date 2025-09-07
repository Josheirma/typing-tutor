//selected keys for dispalying randomly
const _keys = [
    // Letters (lowercase)
    { key: "a", shifted: "no" },
    { key: "b", shifted: "no" },
    { key: "c", shifted: "no" },
    { key: "d", shifted: "no" },
    { key: "e", shifted: "no" },
    { key: "f", shifted: "no" },
    { key: "g", shifted: "no" },
    { key: "h", shifted: "no" },
    { key: "i", shifted: "no" },
    { key: "j", shifted: "no" },
    { key: "k", shifted: "no" },
    { key: "l", shifted: "no" },
    { key: "m", shifted: "no" },
    { key: "n", shifted: "no" },
    { key: "o", shifted: "no" },
    { key: "p", shifted: "no" },
    { key: "q", shifted: "no" },
    { key: "r", shifted: "no" },
    { key: "s", shifted: "no" },
    { key: "t", shifted: "no" },
    { key: "u", shifted: "no" },
    { key: "v", shifted: "no" },
    { key: "w", shifted: "no" },
    { key: "x", shifted: "no" },
    { key: "y", shifted: "no" },
    { key: "z", shifted: "no" },
    // Letters (uppercase)
    { key: "A", shifted: "yes" },
    { key: "B", shifted: "yes" },
    { key: "C", shifted: "yes" },
    { key: "D", shifted: "yes" },
    { key: "E", shifted: "yes" },
    { key: "F", shifted: "yes" },
    { key: "G", shifted: "yes" },
    { key: "H", shifted: "yes" },
    { key: "I", shifted: "yes" },
    { key: "J", shifted: "yes" },
    { key: "K", shifted: "yes" },
    { key: "L", shifted: "yes" },
    { key: "M", shifted: "yes" },
    { key: "N", shifted: "yes" },
    { key: "O", shifted: "yes" },
    { key: "P", shifted: "yes" },
    { key: "Q", shifted: "yes" },
    { key: "R", shifted: "yes" },
    { key: "S", shifted: "yes" },
    { key: "T", shifted: "yes" },
    { key: "U", shifted: "yes" },
    { key: "V", shifted: "yes" },
    { key: "W", shifted: "yes" },
    { key: "X", shifted: "yes" },
    { key: "Y", shifted: "yes" },
    { key: "Z", shifted: "yes" },
    // Digits
    { key: "0", shifted: "no" },
    { key: "1", shifted: "no" },
    { key: "2", shifted: "no" },
    { key: "3", shifted: "no" },
    { key: "4", shifted: "no" },
    { key: "5", shifted: "no" },
    { key: "6", shifted: "no" },
    { key: "7", shifted: "no" },
    { key: "8", shifted: "no" },
    { key: "9", shifted: "no" },
    // Printable symbols
    { key: "!", shifted: "yes" },
    { key: '"', shifted: "yes" },
    { key: "#", shifted: "yes" },
    { key: "$", shifted: "yes" },
    { key: "%", shifted: "yes" },
    { key: "&", shifted: "yes" },
    { key: "'", shifted: "no" },
    { key: "(", shifted: "yes" },
    { key: ")", shifted: "yes" },
    { key: "*", shifted: "yes" },
    { key: "+", shifted: "yes" },
    { key: ",", shifted: "no" },
    { key: "-", shifted: "no" },
    { key: ".", shifted: "no" },
    { key: "/", shifted: "no" },
    { key: ":", shifted: "yes" },
    { key: ";", shifted: "no" },
    { key: "<", shifted: "yes" },
    { key: "=", shifted: "no" },
    { key: ">", shifted: "yes" },
    { key: "?", shifted: "yes" },
    { key: "@", shifted: "yes" },
    { key: "[", shifted: "no" },
    { key: "\\", shifted: "no" },
    { key: "]", shifted: "no" },
    { key: "^", shifted: "yes" },
    { key: "_", shifted: "yes" },
    { key: "`", shifted: "no" },
    { key: "{", shifted: "yes" },
    { key: "|", shifted: "yes" },
    { key: "}", shifted: "yes" },
    { key: "~", shifted: "yes" },
];
// // Common control/navigation keys
// { key: "Enter" }, { key: "Escape" }, { key: "Backspace" }, { key: "Tab" },
// { key: "Shift" }, { key: "Control" }, { key: "Alt" }, { key: "Meta" },
// { key: "ArrowUp" }, { key: "ArrowDown" }, { key: "ArrowLeft" }, { key: "ArrowRight" },
// { key: "Space" } // for completeness
//holds character values checked
let objOfChosenTextboxes = [];
const checkboxes = document.querySelectorAll(".checkboxes");
export function createLetterList() {
    //div container for all pairs
    const listItem = document.getElementById("listItem");
    // Loop through items
    _keys.forEach((obj, i) => {
        // Container for one label + radio pair
        const pair = document.createElement("div");
        pair.className = "pair";
        // Label first
        const label = document.createElement("label");
        label.textContent = obj.key;
        // Checkbox second
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.id = obj.key;
        checkbox.className = "checkboxes";
        // Append label + radio to the pair
        pair.appendChild(label);
        pair.appendChild(checkbox);
        // Append the pair to the container div
        listItem.appendChild(pair);
        //checkbox changed
        checkbox.addEventListener("change", () => {
            //is just checked
            if (checkbox.checked) {
                //already have 10 checked
                if (objOfChosenTextboxes && objOfChosenTextboxes.length > 9) {
                    //uncheck
                    checkbox.checked = false;
                    console.log(objOfChosenTextboxes);
                    return;
                }
                //room for this check
                else {
                    //push character
                    objOfChosenTextboxes.push({ key: checkbox.id, shifted: obj.shifted });
                    console.log(objOfChosenTextboxes);
                    //save
                    localStorage.setItem("checkMarksMarked", JSON.stringify(objOfChosenTextboxes));
                }
            }
            //is just unchecked
            else if (!checkbox.checked) {
                //remove from array
                objOfChosenTextboxes = objOfChosenTextboxes.filter((item) => item.key != obj.key);
                //objOfChosenTextboxes = [...objOfChosenTextboxes, ...temp]
                //console.log(objOfChosenTextboxes);
                //save
                localStorage.setItem("checkMarksMarked", JSON.stringify(objOfChosenTextboxes));
            }
        });
    });
}
//# sourceMappingURL=script2.js.map