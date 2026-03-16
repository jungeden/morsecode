// startQuiz()
// nextQuestion()
// submitAnswer()
// replay()
// weakPractice()

// import {playMorse} from "./audio.js";
// import {CopygenerateQuestions} from "./quiz-generator.js";
// import {CopysaveRanking} from "./ranking.js";

import {TEXT_TO_MORSE} from "./morse-data.js";
import {generateQuestions} from "./quiz.js";
import {playMorse,playWord,audioCtx} from "./audio.js";
import {saveRanking} from "./ranking.js";
import {updateWrongStats} from "./stats.js";

const difficulty=document.getElementById("difficulty");
const speed=document.getElementById("speed");
const start=document.getElementById("start");
const play=document.getElementById("play");
const replay=document.getElementById("replay");
const answer=document.getElementById("answer");
const submit=document.getElementById("submit");

let questions=[];
let index=0;
let results=[];
let current;

start.onclick=async()=>{
await audioCtx.resume();

questions=generateQuestions(difficulty.value);
index=0;
results=[];

next();
};

function next(){

if(index>=questions.length){
finish();
return;
}

current=questions[index];
replayMorse();

}

async function replayMorse(){

if(current.length>1)
await playWord(current,Number(speed.value),TEXT_TO_MORSE);

else
await playMorse(TEXT_TO_MORSE[current],Number(speed.value));

}

play.onclick=replayMorse;
replay.onclick=replayMorse;

submit.onclick=()=>{

let user=answer.value.toUpperCase().trim();
let correct=user===current;

results.push({q:current,user,correct});

if(!correct)
updateWrongStats(current,user);

answer.value="";
index++;

next();

};

function finish(){

let score=results.filter(r=>r.correct).length;

saveRanking("copy",difficulty.value,score);

alert("Score "+score);

}