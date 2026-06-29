let num= ["JS","React","Node"];
let sum=num.reduce((acc,curr)=>{
return acc+curr.length;
},0);
console.log(sum);