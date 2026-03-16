// //mod
// // listening
// // writing


// // copy.html
// // send.html
// // ranking.html

// // export function saveRanking(mode,level,score){}

// // export function getRanking(mode,level){}

// // export function renderRanking(containerId,mode,level){}

// //copy.html
// export function CopysaveRanking(score) {
//         const level = difficulty.value;
//         let allRanking =
//           JSON.parse(localStorage.getItem("morse_rank_all")) || {};
//         if (!allRanking[level]) allRanking[level] = [];
//         const attemptId = allRanking[level].length + 1;
//         allRanking[level].push({
//           attemptId,
//           score,
//           date: new Date().toLocaleDateString(),
//           time: new Date().toLocaleTimeString(),
//         });
//         allRanking[level].sort((a, b) => b.score - a.score);
//         allRanking[level] = allRanking[level].slice(0, 10);
//         localStorage.setItem("morse_rank_all", JSON.stringify(allRanking));
//       }

//    export   function CopyrenderRanking() {
//         let allRanking =
//           JSON.parse(localStorage.getItem("morse_rank_all")) || {};
//         const level = difficulty.value;
//         const ranking = allRanking[level] || [];
//         let html = `<h2>${level.toUpperCase()} Ranking</h2>`;
//         ranking.forEach((r, i) => {
//           html += `<div>${i + 1}. Attempt #${r.attemptId} : ${r.score} pts (${r.date} ${r.time})</div>`;
//         });
//         rankingPanel.innerHTML = html;
//       }

// //send.html
// export function SendsaveRanking(score) {
//         const level = difficulty.value;

//         let allRanking =
//           JSON.parse(localStorage.getItem("morse_rank_writing")) || {};

//         if (!allRanking[level]) allRanking[level] = [];

//         const attemptId = allRanking[level].length + 1;

//         allRanking[level].push({
//           attemptId,
//           score,
//           date: new Date().toLocaleDateString(),
//           time: new Date().toLocaleTimeString(),
//         });

//         allRanking[level].sort((a, b) => b.score - a.score);

//         allRanking[level] = allRanking[level].slice(0, 10);

//         localStorage.setItem("morse_rank_writing", JSON.stringify(allRanking));
//       }
//       //   function renderRanking() {
//       //     let rank = JSON.parse(localStorage.getItem("morse_rank")) || [];
//       //     let html = "<h3>Top 10 Ranking</h3>";
//       //     rank.forEach((r, i) => {
//       //       html += `<div>${i + 1}. ${r.score} pts (${r.date} ${r.time})</div>`;
//       //     });
//       //     rankingPanel.innerHTML = html;
//       //   }
// export function SendrenderRanking() {
//         let allRanking =
//           JSON.parse(localStorage.getItem("morse_rank_writing")) || {};

//         const level = difficulty.value;
//         const ranking = allRanking[level] || [];

//         let html = `<h2>${level.toUpperCase()} Writing Ranking</h2>`;

//         ranking.forEach((r, i) => {
//           html += `<div>
//       ${i + 1}. Attempt #${r.attemptId} :
//       ${r.score} pts
//       (${r.date} ${r.time})
//     </div>`;
//         });

//         rankingPanel.innerHTML = html;
//       }

export function saveRanking(mode,level,score){

let all=JSON.parse(localStorage.getItem("morse_rank"))||{};

if(!all[mode]) all[mode]={};
if(!all[mode][level]) all[mode][level]=[];

all[mode][level].push({
score,
date:new Date().toLocaleDateString(),
time:new Date().toLocaleTimeString()
});

all[mode][level].sort((a,b)=>b.score-a.score);

all[mode][level]=all[mode][level].slice(0,10);

localStorage.setItem("morse_rank",JSON.stringify(all));

}

export function getRanking(mode,level){

let all=JSON.parse(localStorage.getItem("morse_rank"))||{};
return (all[mode]&&all[mode][level])||[];

}