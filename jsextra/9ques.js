const numbers = [10, 20, 30, 40, 50];
 let largest=numbers[0]
 for (let i of numbers){
    if(i >largest){
    largest=i
    }
 }
 console.log(largest)