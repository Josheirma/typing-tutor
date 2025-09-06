

      const beepSound = document.getElementById("beepSound") as HTMLAudioElement;
      const buzzSound = document.getElementById("buzzSound") as HTMLAudioElement;
      const myInput = document.getElementById("myInput") as HTMLInputElement;
      const messageInput = document.getElementById("messageInput") as HTMLInputElement;
      const suppliedCharacter = document.getElementById("suppliedCharacter");
      const container = document.getElementById("container");
      const startButton = document.getElementById("startButton");
      const startWrapper = document.getElementById("startWrapper");

      let audioUnlocked = false;
      let numberCorrect = 0;
      let numberWrong = 0;
      let wrongcounter = 0;
      let symbolMap : Array<string> = []
      //let stringOfSymbolMap : string= ""
      let letterArraySize = 10;
      console.log(letterArraySize)
      if (!localStorage.getItem('checkMarksMarked')) {
        
        symbolMap = [ "0","1","2","3","4","5","6","7","8","9" ];
      }else{
        const stringMap = localStorage.getItem("checkMarksMarked")
        symbolMap = stringMap ? JSON.parse(stringMap) : [];
        letterArraySize = symbolMap.length;
      }
      let _number = Math.floor(Math.random() * letterArraySize);
      //if there isnt showing a button
      if(startWrapper!.style.display === "none"){
        suppliedCharacter!.textContent = symbolMap[_number] ?? "";
      }
      
      // Unlock audio and show GUI
      startButton?.addEventListener("click", () => {
        // Unlock audio
        beepSound.play().then(() => beepSound.pause()).catch(() => {});
        //buzzSound.play().then(() => buzzSound.pause()).catch(() => {});
        audioUnlocked = true;
        // Show GUI
        startWrapper!.style.display = "none";
        container!.style.display = "block";
        // Initialize first number and focus
        suppliedCharacter!.textContent = symbolMap[_number] ?? "";
        myInput.focus();
      });

      
      
      myInput.addEventListener("blur", () => setTimeout(() => myInput.focus(), 0));

      
      
      myInput.addEventListener("input", (event: Event)  => {
        console.log("symbol map:", symbolMap);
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
          if (wrongcounter === 0) wrongcounter = 2;
          messageInput.value = `Right: ${numberCorrect} - Wrong: ${numberWrong}`;
          playBuzz();
          return;
        }
        if (wrongcounter === 0) _number = Math.floor(Math.random() * letterArraySize);
          else wrongcounter--;
           suppliedCharacter!.textContent = symbolMap[_number] ?? "";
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
    