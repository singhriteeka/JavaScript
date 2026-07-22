/*
var name="tapu";
var name="Riteeka Singh"
console.log(name);
*/

/*
//let age=18;
let age=20;
console.log(age);
*/

/*
//const country="india";
//const country="pak";

const pi=3.14;
//pi=3.15;
console.log(pi);
//console.log(country);
*/

/*
let name="John";
console.log(typeof(name));//string
let age=20;
console.log(typeof(age));//number
let fruit=true;
console.log(typeof(fruit));//boolean
let college;
console.log(typeof(college));//undefined
let data=null;
console.log(typeof(data));//object
let bignumber=1234567890n;
console.log(typeof(bignumber));//bigint
console.log(" ");
console.log("==========================================");
console.log(typeof("John"));//string
console.log(typeof(25));//number
console.log(typeof(true));//boolean
*/

/*
console.log("Operator:-");
console.log("==========================================");
console.log("Arithmatic Operator:-");
console.log("-------------------------------------------");
let a=100;
let b=20;

console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);
console.log(a%b);
console.log(2**3);
*/

/*
console.log("Assignment Operator:-");
console.log("-------------------------------------------");
let a=10;
console.log(a=5);
console.log(a+=5);
console.log(a-=5);
console.log(a*=5);
console.log(a/=5);
*/

/*
console.log("Comparison Operator:-");
console.log("-------------------------------------------");
let a="10";
let b=10;

console.log(a==b);
console.log(a===b);
console.log(a!=b);
console.log(a!==b);
console.log(a<b);
console.log(a>b);
console.log(a<=b);
console.log(a>=b);
*/

/*
console.log("Logical Operator:-");
console.log("-------------------------------------------");
console.log("AND:--");
console.log(true&& true);//true
console.log(true&&false);//false
console.log(false&&false);//false
console.log(false&&true);//false


console.log("OR:--");
console.log(true|| true);//true
console.log(true||false);//true
console.log(false||false);//false
console.log(false||true);//true

console.log("NOT:--");
console.log(!true);
console.log(!1);
*/

/*
console.log("Control Flow:-");
console.log("-------------------------------------------");
console.log("IF:--");

let age=19;
if (age>18){
    console.log("Adult");
}

console.log("IF-ELSE:---");
let ages=16;
if(ages>18){
    console.log("Adult");
}else{
    console.log("Child");
}
*/

/*
let marks=85;
if(marks>=90){
    console.log("A");
}
else if(marks>=80){
    console.log("B");
}
else{
    console.log("C");
}
*/

/*
let mark=3;
switch(mark){
    case 1:
        console.log("sunday");
        break;
    case 2:
        console.log("monday");
        break;
    case 3:
        console.log("tuesday");
        break;
    case 4:
        console.log("other day");
}
*/

/*
let age=17;

result=age>=18 ? "ADULT" : "CHILD";
console.log(result);

let age=15;

result=age>=18 ? "VOTE" : "NOT VOTE";
console.log(result);
*/

/*
//prime or not prime(for loop)
let num=6;
let c=0;
for(let i=1;i<=5;i++){
    if(num%i==0){
        c++;
    }
}

if(c==2){
    console.log("Prime");
}
else{
    console.log("Not prime");
}
*/

/*
//prime or not prime(while loop)
let num=6;
let c=0;
let i=1;
while(i <=5){
    if(num %i==0){
        c++;
    }
    i++;
}

if(c==2){
    console.log("Prime");
}else{
    console.log("Not prime");
}
*/

/*
//prime or not primr(do while loop)
let num=8;
let c=0;
let i=1;
do{
    if(num%i==0){
        c++;
    }
    i++;
}
while(i<=10);
if(c==2){
    console.log("Prime")
}else{
    console.log("Not prime")
}
*/

/*
for(let i=1;i<=5;i++){   
    if (i==4){
        break;
    }
    console.log(i);
}
*/

/*
let i=10;
while(i>=1){
    if (i==5){
        i--;
        continue;
    }
    console.log(i);
    i--;
}
*/

/*
let n=9;
do{
    if(n==15){
        n++;
        continue;
    }

    if(n%2==0){
        console.log(n+"-even");
    }
    else{
        console.log(n+"-odd");
    }
    
    n++;
}
while(n<=19);
*/

/*
//FUNCTION
function add1(){
    console.log(5+3);
}
function greet(){
    console.log("Hello ,Good Morning");
}
function add2(){
    console.log(50-38);
}
add2();
greet();
add1();
*/

/*
//function with parameters
function hello(name){
    console.log("hello "+name);
}
hello("kirti");

function multiply(a,b){
    console.log(a*b);
}
multiply(12,5);

function prime(n){
    let count=0
    for(let i=1;i<=5;i++){
        if(n%i==0){
            count++;
        }
    }

    if (count==2){
            console.log(n+" is prime");
    }else{
            console.log(n+" is not prime");
    }
}
prime(8);

function even(a){
    if(a%2==0){
        console.log(a+" is even");
    }else{
        console.log(a+" is odd");
    }
}
even(37);
*/

//function with return value
function add(a,b){
    return a+b;
}
let result=add(45,15);
console.log(result);
//========================
function even(n){
    if (n%2==0){
        return "even";
    }else{
        return "odd";
    }
}
let res =even(8);
console.log(res);
//========================











