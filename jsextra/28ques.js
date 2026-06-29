let num= [[1,2], [3,4], [5,6]];
let product=num.reduce((acc,curr)=>{
return acc.concat(curr);
},[]);
console.log(product);