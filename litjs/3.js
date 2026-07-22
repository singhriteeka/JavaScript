let matrix =[[1,2,3],[4,5,6],[7,8,9]];
let product=matrix.reduce((acc,curr)=>{
return acc.concat(curr);
},[]);
console.log(product);


