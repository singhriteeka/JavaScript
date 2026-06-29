const numbers = [10, 20, 30, 40, 50];
 let smallest=numbers[0]
 for (let i of numbers){
    if(i <smallest){
    smallest=i
    }
 }
 console.log(smallest)