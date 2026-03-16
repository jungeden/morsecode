// space key detection
// dot dash detection
// submitAnswer()
// nextQuestion()

import {generateQuestions} from "./quiz.js";
import {morseToText} from "./translator.js";
import {saveRanking} from "./ranking.js";
import {updateWrongStats} from "./stats.js";

let questions=[];
let index=0;

let currentInput="";
let pressStart=0;

const dotThreshold=200;

document.addEventListener("keydown",e=>{

if(e.code==="Space"&&pressStart===0){

pressStart=Date.now();

}

});

document.addEventListener("keyup",e=>{

if(e.code==="Space"&&pressStart>0){

let duration=Date.now()-pressStart;

pressStart=0;

if(duration<dotThreshold)
currentInput+=".";

else
currentInput+="-";

}

});

document.addEventListener("keydown",e=>{

if(e.key==="Enter")
submit();

});

function submit(){

let user=morseToText(currentInput);
let correct=user===questions[index];

if(!correct)
updateWrongStats(questions[index],user);

index++;
currentInput="";

if(index>=questions.length)
finish();

}

function finish(){

let score=0;

saveRanking("send","normal",score);

alert("Finished");

}