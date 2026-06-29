let n="madam";
let rev="";
let temp=n;

for(let i=n.length-1;i>=0;i--){
    rev=rev+n[i]
}
if(temp == rev){
    console.log("Palindrome");
}else{
    console.log("Not Palindrome");
}
