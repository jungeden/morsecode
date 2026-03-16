
// copy.html
// send.html

export let kochLevel = 2;

export function getKochPool(){
 return KOCH_SEQUENCE.slice(0,kochLevel);
}

export function levelUp(score){
 if(score>=9) kochLevel++;
}