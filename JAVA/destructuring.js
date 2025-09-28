//Destruction allows you to extract values from objects or array into
//distinct variables

let nums = [1,2,3,4,5,6,7,8,9,10]

let[First,second,...rest] = nums

console.log(First) // ouput: 1
console.log(second) // output: 2
console.log(rest)  // output: {3,4,5,6,7,8,9,10}