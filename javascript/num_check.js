//using if statement
let num = -5
if(num>0){
    console.log("positive")
}else if(num<0){
    console.log("negative")
}else{
    console.log("zero")
}
//using ternary operators
let val =10
let result = num > 0 ? "positive" : num < 0 ? "negative" : "zero";
console.log(result)
//using switch statements
let number = -9
switch(true){
    case number > 0:
        console.log("positive")
        break;
    case number < 0:
        console.log("negative")
        break;
    default:
        console.log("zero")
}
