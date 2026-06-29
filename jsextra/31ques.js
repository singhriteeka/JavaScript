let words = ["JavaScript", "React", "NodeJS", "MongoDB"];
let longestWord = "";

for (let word of words) {
    if (word.length > longestWord.length) {
        longestWord = word; 
    }
}

console.log(longestWord); 