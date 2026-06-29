let num= [10,20,30,40];
let sum=num.reduce((acc,curr)=>{
return acc+curr;
},0);
console.log(sum);