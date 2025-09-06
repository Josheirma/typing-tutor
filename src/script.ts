//All the elements
const beepSound = document.getElementById("beepSound") as HTMLAudioElement;
const buzzSound = document.getElementById("buzzSound") as HTMLAudioElement;
const myInput = document.getElementById("myInput") as HTMLInputElement;
const messageInput = document.getElementById("messageInput") as HTMLInputElement;
const suppliedCharacter = document.getElementById("suppliedCharacter");
const container = document.getElementById("container");
const startButton = document.getElementById("startButton");
const startWrapper = document.getElementById("startWrapper");

//for priming sound to make it play right
let audioUnlocked = false;
let numberCorrect = 0;
let numberWrong = 0;
let wrongcounter = 0;
let symbolMap: Array<string> = [];
//default start of number of keys
let letterArraySize = 10;
//checks if player has picked keys on other html page
if (!localStorage.getItem("checkMarksMarked")) {
  //default keys, when player hasn't chosen own keys
  symbolMap = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
} else {
  //player chose keys, that were saved to localstorage
  const stringMap = localStorage.getItem("checkMarksMarked");
  symbolMap = stringMap ? JSON.parse(stringMap) : [];
  letterArraySize = symbolMap.length;
}
//picks a number from the array that is sized to fit characters/characters selected
let _number = Math.floor(Math.random() * letterArraySize);
//if there is no button, do initial get character to display
if (startWrapper!.style.display === "none") {
  suppliedCharacter!.textContent = symbolMap[_number] ?? "";
}

// Unlock audio and show GUI
startButton?.addEventListener("click", () => {
  // Unlock audio
  beepSound
    .play()
    .then(() => beepSound.pause())
    .catch(() => {});
  //buzzSound.play().then(() => buzzSound.pause()).catch(() => {});
  audioUnlocked = true;
  // Show GUI
  startWrapper!.style.display = "none";
  container!.style.display = "block";
  // Initialize first number and focus
  suppliedCharacter!.textContent = symbolMap[_number] ?? "";
  myInput.focus();
});

myInput.addEventListener("input", (event: Event) => {
  myInput.value = "";
  // TypeScript sees `event` as generic Event.
  // Cast it to InputEvent
  const _inputEvent = event as InputEvent;
  const key = _inputEvent.data ?? "";
  if (key === symbolMap[_number]) {
    numberCorrect++;
    messageInput.value = `Right: ${numberCorrect} - Wrong: ${numberWrong}`;
    playBeep();
  } else {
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
    suppliedCharacter!.textContent = symbolMap[_number] ?? "";
  } else {
    //when correct answer, decrements counter so that if zero, above, will display new character
    wrongcounter--;
    return;
  }
});

export function playBeep() {
  if (!audioUnlocked) return;
  beepSound.currentTime = 0;
  beepSound.play().catch(() => {});
}

export function playBuzz() {
  if (!audioUnlocked) return;
  buzzSound.currentTime = 0;
  buzzSound.play().catch(() => {});
}
