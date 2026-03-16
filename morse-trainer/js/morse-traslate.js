// // send.html
// // copy.html

// export function morseToText(morse){
//         return morse
//           .split(" ")
//           .map((m) => {
//             for (const [k, v] of Object.entries(TEXT_TO_MORSE)) {
//               if (v === m) return k;
//             }
//             return "?";
//           })
//           .join("");
//       }

// export function textToMorse(text){}

import {TEXT_TO_MORSE} from "./morse-data.js";

export function morseToText(morse){

return morse
.split(" ")
.map(m=>{
for(const[k,v]of Object.entries(TEXT_TO_MORSE)){
if(v===m) return k;
}
return "?";
})
.join("");

}

export function textToMorse(text){

return text
.split("")
.map(c=>TEXT_TO_MORSE[c])
.join(" ");

}