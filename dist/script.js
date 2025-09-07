var _a, _b;
//All the elements
const beepSound = document.getElementById("beepSound");
const buzzSound = document.getElementById("buzzSound");
const messageInput = document.getElementById("messageInput");
const suppliedCharacter = document.getElementById("suppliedCharacter");
const container = document.getElementById("container");
const startButton = document.getElementById("startButton");
const startWrapper = document.getElementById("startWrapper");
//for priming sound to make it play right
let audioUnlocked = false;
let numberCorrect = 0;
let numberWrong = 0;
let wrongcounter = 0;
let symbolMap;
//default start of number of keys
let letterArraySize = 10;
//checks if player has picked keys on other html page
if (!localStorage.getItem("checkMarksMarked")) {
    //default keys, when player hasn't chosen own keys
    symbolMap = [{ key: "0", shifted: "no" },
        { key: "1", shifted: "no" },
        { key: "2", shifted: "no" },
        { key: "3", shifted: "no" },
        { key: "4", shifted: "no" },
        { key: "5", shifted: "no" },
        { key: "6", shifted: "no" },
        { key: "7", shifted: "no" },
        { key: "8", shifted: "no" },
        { key: "9", shifted: "no" },];
}
else {
    //player chose keys, that were saved to localstorage
    const stringMap = localStorage.getItem("checkMarksMarked");
    symbolMap = stringMap ? JSON.parse(stringMap) : [];
    letterArraySize = symbolMap.length;
}
//picks a number from the array that is sized to fit characters/characters selected
let _number = Math.floor(Math.random() * letterArraySize);
//if there is no button, do initial get character to display
if (startWrapper.style.display === "none") {
    suppliedCharacter.textContent = (_b = (_a = symbolMap[_number]) === null || _a === void 0 ? void 0 : _a.key) !== null && _b !== void 0 ? _b : "";
    console.log("got here:!");
}
// Unlock audio and show GUI
startButton === null || startButton === void 0 ? void 0 : startButton.addEventListener("click", () => {
    var _a, _b;
    // Unlock audio
    beepSound
        .play()
        .then(() => beepSound.pause())
        .catch(() => { });
    //buzzSound.play().then(() => buzzSound.pause()).catch(() => {});
    audioUnlocked = true;
    // Show GUI
    startWrapper.style.display = "none";
    container.style.display = "block";
    // Initialize first number and focus
    suppliedCharacter.textContent = (_b = (_a = symbolMap[_number]) === null || _a === void 0 ? void 0 : _a.key) !== null && _b !== void 0 ? _b : "";
    //console.log(suppliedCharacter?.textContent)
});
document.addEventListener("keydown", (event) => {
    var _a, _b, _c, _d, _e;
    let key = event.key;
    // if(event.key === "Shift" && key === symbolMap[_number]?.key){
    //   alert("shift")
    // }
    // if(event.key == "Shift"){
    //   return
    // }
    if (event.shiftKey && ((_a = symbolMap[_number]) === null || _a === void 0 ? void 0 : _a.shifted) === "yes" && event.key === ((_b = symbolMap[_number]) === null || _b === void 0 ? void 0 : _b.key)) {
        key = symbolMap[_number].key;
    }
    else if (event.shiftKey) {
        return;
    }
    if (key === ((_c = symbolMap[_number]) === null || _c === void 0 ? void 0 : _c.key)) {
        numberCorrect++;
        messageInput.value = `Right: ${numberCorrect} - Wrong: ${numberWrong}`;
        playBeep();
    }
    else {
        numberWrong++;
        //if there is a wrong answer display same character 3 more times
        wrongcounter = 2;
        messageInput.value = `Right: ${numberCorrect} - Wrong: ${numberWrong}`;
        playBuzz();
        return;
    }
    //if correct key, or wrong key has been correct two times
    //when correct answer
    if (wrongcounter === 0) {
        _number = Math.floor(Math.random() * letterArraySize);
        suppliedCharacter.textContent = (_e = (_d = symbolMap[_number]) === null || _d === void 0 ? void 0 : _d.key) !== null && _e !== void 0 ? _e : "";
    }
    else {
        //when correct answer, decrements counter so that if zero, above, will display new character
        wrongcounter--;
        return;
    }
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