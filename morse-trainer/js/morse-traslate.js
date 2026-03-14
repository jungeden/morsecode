// send.html
// copy.html

export function morseToText(morse){
        return morse
          .split(" ")
          .map((m) => {
            for (const [k, v] of Object.entries(TEXT_TO_MORSE)) {
              if (v === m) return k;
            }
            return "?";
          })
          .join("");
      }

export function textToMorse(text){}