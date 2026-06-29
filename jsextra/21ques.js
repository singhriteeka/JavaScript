let word=["madam","hello","level","world"];
let result=word.filter(word=>{
    let rev=word.split("").reverse().join("");
    return word===rev;
});
console.log(result);
