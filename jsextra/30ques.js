let num = [80, 90, 70, 60];

let sum = num.reduce((acc, curr) => acc + curr, 0);

let average = sum / num.length;

console.log(average); 