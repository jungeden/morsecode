// Morse 사전
const TEXT_TO_MORSE = {
  A:".-",B:"-...",C:"-.-.",D:"-..",E:".",F:"..-.",G:"--.",
  H:"....",I:"..",J:".---",K:"-.-",L:".-..",M:"--",
  N:"-.",O:"---",P:".--.",Q:"--.-",R:".-.",S:"...",T:"-",
  U:"..-",V:"...-",W:".--",X:"-..-",Y:"-.--",Z:"--.."
};

const LEVELS = {
  easy: ["E","T","A","N","I","M"],
  normal: Object.keys(TEXT_TO_MORSE),
  word: ["SOS","HELLO","TEST","CODE","RADIO","MORSE"]
};
const KOCH_SEQUENCE = [
        "K",
        "M",
        "R",
        "S",
        "U",
        "A",
        "P",
        "T",
        "L",
        "O",
        "W",
        "I",
        ".",
        "N",
        "J",
        "E",
        "F",
        "0",
        "Y",
        "V",
        "G",
        "5",
        "/",
        "Q",
        "9",
        "Z",
        "H",
        "3",
        "8",
        "B",
        "?",
        "4",
        "2",
        "7",
        "C",
        "1",
        "D",
        "6",
        "X",
      ];