let arr=["madam","hello","level","world"]
for(let word of arr){
    let rev=word.split("").reverse().join("");

    if(word==rev){
        console.log(word+"-Palindrome")
    }
    else{
        console.log("Not palindrome")
    }
}