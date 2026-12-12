const name = "hitesh"
const repoCount = 50

// console.log(name + repoCount + " Value");

console.log(`Hello my name is ${name} and my repo count is ${repoCount}`)
const gameName = new String('hitesh-hc')
console.log(gameName);// [String: 'hitesh-hc']
console.log(gameName[0]) // output h

// console.log(gameName[0]);
// console.log(gameName.__proto__); // output {}


// console.log(gameName.length);//8
// console.log(gameName.toUpperCase()); // HITESHHC
console.log(gameName.charAt(2)); //t
console.log(gameName.indexOf('t')); // 2

const newString = gameName.substring(0, 4) // output = hite ,, cannot consider negative values 
                                        // will eventually start from zero even if negative value is given
console.log(newString);

const anotherString = gameName.slice(-8, 4)
console.log(anotherString);//ite

const newStringOne = "   hitesh    "
console.log(newStringOne);
console.log(newStringOne.trim());// used to eliminate the forward and backward trailing spaces
                                // output = hitesh
const url = "https://hitesh.com/hitesh%20choudhary"

console.log(url.replace('%20', '-')) //"https://hitesh.com/hitesh-choudhary"


console.log(url.includes('sundar'))//false

console.log(gameName.split('-')); // returns an array
                                 // output = [ "hitesh" , "hc" , "com" ]

// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/valueOf
// other functions are available on the site mentioned above