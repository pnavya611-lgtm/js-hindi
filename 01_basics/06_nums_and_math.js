const score = 400
const balance = new Number (100)
console.log(balance);//[Number: 100]

console.log(balance.toString().length)
console.log(typeof balance); //object (when we use new string or tostring function )
                            // type of will be an object not string , if it was originally a string
                            // then we will get string as output

console.log(balance.toFixed(2)) // 100.00 if balance=100.567  we get 100.57(round off to 2 decimal)
console.log(score.toFixed(2))//400.00

const othernumber = 23.8966 //
console.log(othernumber.toPrecision(3))// if 3 is given inside = 23.9
                                      //24 if 2
                                      //4=23.90
                                      //5=23.89
                        
const hundreds= 100000
console.log(hundreds.toLocaleString('en-IN')); //1,00,000

//+++++++++++++++++++++++++++++MATHS+++++++++++++++++++++++++++++
// console.log(Math);
// console.log(Math.abs(-4)); //4
// console.log(Math.round(4.6));//5
// console.log(Math.ceil(4.2));//5
// console.log(Math.floor(4.9));//4
// console.log(Math.min(4, 3, 6, 8));//3
// console.log(Math.max(4, 3, 6, 8));  //9

console.log(Math.random())// gives number between 0 and 1
console.log((Math.random()*10)+1);
console.log(Math.floor(Math.random()*10)+1);

const min=10
const max=20

console.log(Math.floor(Math.random()*(max-min+1))+min); //(remember this formula)




