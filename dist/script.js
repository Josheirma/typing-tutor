var _a;
const beepSound = document.getElementById("beepSound");
const buzzSound = document.getElementById("buzzSound");
const myInput = document.getElementById("myInput");
const messageInput = document.getElementById("messageInput");
const suppliedCharacter = document.getElementById("suppliedCharacter");
const container = document.getElementById("container");
const startButton = document.getElementById("startButton");
const startWrapper = document.getElementById("startWrapper");
let audioUnlocked = false;
let numberCorrect = 0;
let numberWrong = 0;
let wrongcounter = 0;
let symbolMap = [];
//let stringOfSymbolMap : string= ""
let letterArraySize = 10;
console.log(letterArraySize);
if (!localStorage.getItem('checkMarksMarked')) {
    symbolMap = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
}
else {
    const stringMap = localStorage.getItem("checkMarksMarked");
    symbolMap = stringMap ? JSON.parse(stringMap) : [];
    letterArraySize = symbolMap.length;
}
let _number = Math.floor(Math.random() * letterArraySize);
//if there isnt showing a button
if (startWrapper.style.display === "none") {
    suppliedCharacter.textContent = (_a = symbolMap[_number]) !== null && _a !== void 0 ? _a : "";
}
// Unlock audio and show GUI
startButton === null || startButton === void 0 ? void 0 : startButton.addEventListener("click", () => {
    var _a;
    // Unlock audio
    beepSound.play().then(() => beepSound.pause()).catch(() => { });
    //buzzSound.play().then(() => buzzSound.pause()).catch(() => {});
    audioUnlocked = true;
    // Show GUI
    startWrapper.style.display = "none";
    container.style.display = "block";
    // Initialize first number and focus
    suppliedCharacter.textContent = (_a = symbolMap[_number]) !== null && _a !== void 0 ? _a : "";
    myInput.focus();
});
myInput.addEventListener("blur", () => setTimeout(() => myInput.focus(), 0));
myInput.addEventListener("input", (event) => {
    var _a, _b;
    console.log("symbol map:", symbolMap);
    myInput.value = "";
    // TypeScript sees `event` as generic Event.
    // Cast it to InputEvent
    const _inputEvent = event;
    const key = (_a = _inputEvent.data) !== null && _a !== void 0 ? _a : "";
    if (key === symbolMap[_number]) {
        numberCorrect++;
        messageInput.value = `Right: ${numberCorrect} - Wrong: ${numberWrong}`;
        playBeep();
    }
    else {
        numberWrong++;
        if (wrongcounter === 0)
            wrongcounter = 2;
        messageInput.value = `Right: ${numberCorrect} - Wrong: ${numberWrong}`;
        playBuzz();
        return;
    }
    if (wrongcounter === 0)
        _number = Math.floor(Math.random() * letterArraySize);
    else
        wrongcounter--;
    suppliedCharacter.textContent = (_b = symbolMap[_number]) !== null && _b !== void 0 ? _b : "";
});
export function playBeep() {
    if (!audioUnlocked)
        return;
    beepSound.currentTime = 0;
    beepSound.play().catch(() => { });
}
export function playBuzz() {
    if (!audioUnlocked)
        return;
    buzzSound.currentTime = 0;
    buzzSound.play().catch(() => { });
}
//# sourceMappingURL=script.js.map