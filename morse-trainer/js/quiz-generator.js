// // copy.html
// // send.html

// // export function generateQuestions(level,count=10){}

// // export function getMorseForQuestion(q){}

// //send.html
// export function SendgenerateQuestions() {
//         if (difficulty.value === "koch") {
//           const pool = KOCH_SEQUENCE.slice(0, kochLevel);

//           questions = [];

//           for (let i = 0; i < 10; i++)
//             questions.push(pool[Math.floor(Math.random() * pool.length)]);
//         } else {
//           const pool = LEVELS[difficulty.value];

//           questions = [];

//           for (let i = 0; i < 10; i++)
//             questions.push(pool[Math.floor(Math.random() * pool.length)]);
//         }
//       }
//       // if (score >= 9 && difficulty.value === "koch") {
//       //   kochLevel++;
//       // }
//       export function SendnextQuestion() {
//         if (index >= questions.length) {
//           showResult();
//           return;
//         }
//         const q = questions[index];
//         questionElem.textContent = q;
//         qIndex.textContent = index + 1;
//         currentInput = "";
//         currentMorse.textContent = "";
//         previewText.textContent = "";
//         lastKeyTime = 0;
//       };



// //copy.html
// export function CopygenerateQuestions() {
//         if (difficulty.value === "koch") {
//           const pool = KOCH_SEQUENCE.slice(0, kochLevel);

//           questions = [];

//           for (let i = 0; i < 10; i++)
//             questions.push(pool[Math.floor(Math.random() * pool.length)]);
//         } else {
//           const pool = LEVELS[difficulty.value];

//           questions = [];

//           for (let i = 0; i < 10; i++)
//             questions.push(pool[Math.floor(Math.random() * pool.length)]);
//         }
//       }

//    export   function CopygetMorseForQuestion(q) {
//         if (q.length === 1) return TEXT_TO_MORSE[q];
//         return q
//           .split("")
//           .map((c) => TEXT_TO_MORSE[c])
//           .join(" ");
//       }

//   export    async function startQuiz() {
//         CopygenerateQuestions();
//         results = [];
//         currentIndex = 0;
//         quizPanel.classList.remove("hidden");
//         resultPanel.classList.add("hidden");
//         CopynextQuestion();
//       }

//  export     async function CopynextQuestion() {
//         if (currentIndex >= 10) {
//           showResult();
//           return;
//         }
//         currentQuestion = questions[currentIndex];
//         currentMorse = CopygetMorseForQuestion(currentQuestion);
//         qIndex.textContent = currentIndex + 1;
//         answer.value = "";
//         await replay();
//       }

//    export   async function replay() {
//         if (difficulty.value === "word") await playWord(currentQuestion);
//         else await playMorse(currentMorse);
//       }

//    export   function submitAnswer() {
//         const user = answer.value.toUpperCase().trim();
//         if (!user) return;
//         const correct = user === currentQuestion;
//         results.push({
//           question: currentQuestion,
//           user: user,
//           correct: correct,
//         });
//         if (!correct) updateWrongStats(currentQuestion, user);
//         currentIndex++;
//         CopynextQuestion();
//       }


import {LEVELS} from "./morse-data.js";
import {KOCH_SEQUENCE} from "./morse-data.js";

export function generateQuestions(level,count=10,kochLevel=2){

let pool;

if(level==="koch")
pool=KOCH_SEQUENCE.slice(0,kochLevel);

else
pool=LEVELS[level];

let q=[];

for(let i=0;i<count;i++)
q.push(pool[Math.floor(Math.random()*pool.length)]);

return q;

}