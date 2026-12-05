const accountId = 144553
let accountEmail = "navyapandey@google.com"
var accountPassword = "12345"
accountCity = "jaipur"

//accountId = 2// is not allowed since const is used 
// cannot change value in const

console.log(accountId);
accountEmail = "kcc@google.com"
accountPassword = "9090"
accountCity ="hyderabad"
console.table([accountId,accountEmail,accountPassword,accountCity]);
// this gives a table as an output and all the values gets changed except accountId //

/* prefer not to use var because of issue in block scope
and functional scope */ 

// difference btw var and let is that , the value of var changes the second we use it again 
//the same happens in the case 
// if let is used inside loop then it creates a seperate variable just for that block 
//output will be the original value of let which was used before the loop

let points = 10;
if (true) {
  let points = 50; // Creates a separate variable just for this block
}
console.log(points); 

// here output will be 10 not 50. if only points was written inside the loop then the answer would have been 50
 

