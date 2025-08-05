//nice
let num1 =parseFloat(prompt("enter the first number"))
let operator = prompt("enter your operator(+,-,*./)")
let num2 =parseFloat(prompt("Enter the second number"))
switch(operator){
    case "+":
        console.log(`${num1}+${num2}=${num1+num2}`)
        break;
    case "-":
        console.log(`${num1}-${num2}=${num1-num2}`)
        break;
    case "*":
        console.log(`${num1}*${num2}=${num1*num2}`)
        break;
    case "/":
        if(num2 !== 0){
            console.log(`${num1}/${num2}=${num1/num2}`)
        }else{
            console.log("error: dividing by zero")
        }
        break;
    default:
        console.log("invalid operator")
}