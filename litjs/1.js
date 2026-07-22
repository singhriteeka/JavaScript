function array(arr){
    return arr.reduce((total,item)=>total*item,1);
}
let a=[2,3,4];
console.log(array(a));