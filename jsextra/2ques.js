let n="121";
let rev=0;
let temp=n;
let digit;

while(n>0){
    digit = n % 10   
    rev = rev*10+digit 
    n =parseInt(n/10)
} 

if(temp == rev){

    console.log("Palindrome");

}else{

    console.log("Not Palindrome");

}