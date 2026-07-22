function even(evn){
    let result=evn.filter(item=>item%2==0)
    return result;
}
let a=[2,3,4];
console.log(even(a));