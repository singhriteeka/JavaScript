const mypromise=new Promise((resolve)=>{
    resolve({
        name:"Riteeka Singh",
        roll:1008
    });
});

mypromise.then((student)=>{
    console.log(student);
});
