// // copy.html
// // send.html
// // wrong.html


// export  function CopyupdateWrongStats(question, userAnswer) {
//         let stats = JSON.parse(localStorage.getItem("morse_wrong_stats")) || {};
//         if (!stats[question]) stats[question] = { total: 0, mistakes: {} };
//         stats[question].total += 1;
//         if (userAnswer)
//           stats[question].mistakes[userAnswer] =
//             (stats[question].mistakes[userAnswer] || 0) + 1;
//         localStorage.setItem("morse_wrong_stats", JSON.stringify(stats));
//       }

// export function getWrongStats(){}

// export function CopyrenderWrongStats() {
//         let stats = JSON.parse(localStorage.getItem("morse_wrong_stats")) || {};
//         let sorted = Object.entries(stats).sort(
//           (a, b) => b[1].total - a[1].total,
//         );
//         let html = "<h2>Most Confused Letters/Words</h2>";
//         sorted.forEach(([question, data]) => {
//           let mostConfused = Object.entries(data.mistakes).sort(
//             (a, b) => b[1] - a[1],
//           )[0];
//           html += `<div>${question} : ${data.total} times ${mostConfused ? `(Most confused with: ${mostConfused[0]} ${mostConfused[1]} times)` : ""}</div>`;
//         });
//         wrongStatsPanel.innerHTML = html;
//       }

// export function SendupdateWrongStats(question, userAnswer) {
//         let stats =
//           JSON.parse(localStorage.getItem("morse_wrong_stats_writing")) || {};

//         if (!stats[question]) stats[question] = { total: 0, mistakes: {} };

//         stats[question].total += 1;

//         if (userAnswer)
//           stats[question].mistakes[userAnswer] =
//             (stats[question].mistakes[userAnswer] || 0) + 1;

//         localStorage.setItem(
//           "morse_wrong_stats_writing",
//           JSON.stringify(stats),
//         );
//       }
//     export function SendrenderWrongStats() {
//         let stats =
//           JSON.parse(localStorage.getItem("morse_wrong_stats_writing")) || {};

//         let sorted = Object.entries(stats).sort(
//           (a, b) => b[1].total - a[1].total,
//         );

//         let html = "<h2>Most Confused Letters/Words</h2>";

//         sorted.forEach(([question, data]) => {
//           let mostConfused = Object.entries(data.mistakes).sort(
//             (a, b) => b[1] - a[1],
//           )[0];

//           html += `<div>
//       ${question} : ${data.total} times 
//       ${
//         mostConfused
//           ? `(Most confused with: ${mostConfused[0]} ${mostConfused[1]} times)`
//           : ""
//       }
//     </div>`;
//         });

//         document.getElementById("wrongStatsPanel").innerHTML = html;
//       }

export function updateWrongStats(question,user){

let stats=JSON.parse(localStorage.getItem("morse_wrong"))||{};

if(!stats[question])
stats[question]={total:0,mistakes:{}};

stats[question].total++;

if(user)
stats[question].mistakes[user]=(stats[question].mistakes[user]||0)+1;

localStorage.setItem("morse_wrong",JSON.stringify(stats));

}

export function getWrongStats(){

return JSON.parse(localStorage.getItem("morse_wrong"))||{};

}