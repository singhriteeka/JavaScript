const promise=new Promise((resolve,reject)=>{
    resolve("Data loaded sucessfully");
});
promise.then((result)=>{
    console.log(result);
});