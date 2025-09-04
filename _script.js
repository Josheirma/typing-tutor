"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.playBeep = playBeep;
exports.playBuzz = playBuzz;
var beepSound = document.getElementById("beepSound");
var buzzSound = document.getElementById("buzzSound");
var myInput = document.getElementById("myInput");
var messageInput = document.getElementById("messageInput");
var suppliedCharacter = document.getElementById("suppliedCharacter");
var container = document.getElementById("container");
var startButton = document.getElementById("startButton");
var startWrapper = document.getElementById("startWrapper");
var audioUnlocked = false;
var numberCorrect = 0;
var numberWrong = 0;
var wrongcounter = 0;
var _number = Math.floor(Math.random() * 10);
var symbolMap = { 0: "0", 1: "1", 2: "2", 3: "3", 4: "4", 5: "5", 6: "6", 7: "7", 8: "8", 9: "9" };
var numberMap = __assign({}, symbolMap);
if (startWrapper.style.display === "none") {
    suppliedCharacter.textContent = (_a = symbolMap[_number]) !== null && _a !== void 0 ? _a : "";
}
// Unlock audio and show GUI
startButton === null || startButton === void 0 ? void 0 : startButton.addEventListener("click", function () {
    var _a;
    // Unlock audio
    beepSound.play().then(function () { return beepSound.pause(); }).catch(function () { });
    buzzSound.play().then(function () { return buzzSound.pause(); }).catch(function () { });
    audioUnlocked = true;
    // Show GUI
    startWrapper.style.display = "none";
    container.style.display = "block";
    // Initialize first number and focus
    suppliedCharacter.textContent = (_a = symbolMap[_number]) !== null && _a !== void 0 ? _a : "";
    myInput.focus();
});
myInput.addEventListener("blur", function () { return setTimeout(function () { return myInput.focus(); }, 0); });
myInput.addEventListener("input", function (event) {
    var _a, _b;
    myInput.value = "";
    // TypeScript sees `event` as generic Event.
    // Cast it to InputEvent
    var _inputEvent = event;
    var key = (_a = _inputEvent.data) !== null && _a !== void 0 ? _a : "";
    if (key === numberMap[_number]) {
        numberCorrect++;
        messageInput.value = "Right: ".concat(numberCorrect, " - Wrong: ").concat(numberWrong);
        playBeep();
    }
    else {
        numberWrong++;
        if (wrongcounter === 0)
            wrongcounter = 2;
        messageInput.value = "Right: ".concat(numberCorrect, " - Wrong: ").concat(numberWrong);
        playBuzz();
        return;
    }
    if (wrongcounter === 0)
        _number = Math.floor(Math.random() * 10);
    else
        wrongcounter--;
    suppliedCharacter.textContent = (_b = symbolMap[_number]) !== null && _b !== void 0 ? _b : "";
});
function playBeep() {
    if (!audioUnlocked)
        return;
    beepSound.currentTime = 0;
    beepSound.play().catch(function () { });
}
function playBuzz() {
    if (!audioUnlocked)
        return;
    buzzSound.currentTime = 0;
    buzzSound.play().catch(function () { });
}
