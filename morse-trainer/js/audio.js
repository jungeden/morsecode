
// // copy.html
// // alphabet.html


// export const audioCtx =
//  new (window.AudioContext || window.webkitAudioContext)();

// export function beep(duration){
//         const osc = audioCtx.createOscillator();
//         const gain = audioCtx.createGain();
//         osc.frequency.value = 600;
//         gain.gain.value = 0.2;
//         osc.connect(gain);
//         gain.connect(audioCtx.destination);
//         osc.start();
//         setTimeout(() => osc.stop(), duration);
//       }

// export async function playMorse(morse){
//         const unit = Number(speed.value);
//         for (const s of morse) {
//           if (s === ".") {
//             beep(unit);
//             await sleep(unit);
//           }
//           if (s === "-") {
//             beep(unit * 3);
//             await sleep(unit * 3);
//           }
//           await sleep(unit);
//         }
//       }

// export async function playWord(word){
//         for (const c of word) {
//           await playMorse(TEXT_TO_MORSE[c]);
//           await sleep(Number(speed.value) * 3);
//         }
//       }

// function sleep(ms) {
//         return new Promise((r) => setTimeout(r, ms));
//       }

export const audioCtx=new(window.AudioContext||window.webkitAudioContext)();

export function beep(duration){
const osc=audioCtx.createOscillator();
const gain=audioCtx.createGain();

osc.frequency.value=600;
gain.gain.value=0.2;

osc.connect(gain);
gain.connect(audioCtx.destination);

osc.start();
setTimeout(()=>osc.stop(),duration);
}

export function sleep(ms){
return new Promise(r=>setTimeout(r,ms));
}

export async function playMorse(morse,speed){

const unit=Number(speed);

for(const s of morse){

if(s=="."){
beep(unit);
await sleep(unit);
}

if(s=="-"){
beep(unit*3);
await sleep(unit*3);
}

await sleep(unit);
}
}

export async function playWord(word,speed,map){

for(const c of word){

await playMorse(map[c],speed);
await sleep(speed*3);

}
}