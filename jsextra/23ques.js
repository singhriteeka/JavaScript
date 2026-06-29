let num= [1,2,3,4];
let product=num.reduce((acc,curr)=>{
return acc * curr;
},1);
console.log(product);