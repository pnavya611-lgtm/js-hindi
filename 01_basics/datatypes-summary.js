/* data types are divide into two:
1.)primitive
2.) non primitive */

/*PRIMITIVE

# 7 TYPES: string ,Number, boolean, null, undefined , symbol- to make a button unique, BigInt
 
/ NON PRIMITIVE(reference)
array, objects , functions



 NOTE :JavaScript is a dynamically typed language. This means that variable types are 
 determined at runtime, and you do not need to explicitly declare the type of a variable
  before using it. You can assign different types of values to a variable during
   its lifetime.*/

const score =100
const scoreValue =100.3

const isLoggedin=false
const outsidetemp= null
let useremail;

const id = Symbol("123")
const idname= Symbol("123")

console.log(id === idname) // here we use ===(strict equality ) because it Compares two values directly. 
                        //If their data types are different, it immediately returns false.
// here output = false because symbol converts into unique value and hence cannot be same

                        //== (Loose Equality). Performs type coercion—it tries to convert 
                        // one or both values into a matching type before comparing them,
                        //  which often leads to unexpected bugs.
//console.log("5" == 5);   // true  (JavaScript converts the string "5" to number 5)
//console.log("5" === 5);// false

const bigNumber = 345678910657894n 
console.log(typeof bigNumber); // bigint

const myfunction = function( ){
    console.log("hello world");
}
console.log(typeof myfunction) // function object

const heros =["shaktiman","drstrange"]
let myobj = {
    name:"hitesh",
    age: 22,
}
console.log(typeof myobj) // object
console.log(typeof useremail )// undefined


// ********************************************************************************************\
 
// stack(PRIMITIVE) and heap(NON PRIMITIVE) memory

let myyoutubename="hiteshchaudhary"
let anothername=myyoutubename
anothername="chaiaurcode"
console.log(anothername); // chaiaurcode
console.log(myyoutubename);//hiteshchaudhary // case of stack where it makes a copy and changes 
                            // the value, the original value does not change

let userone ={
    email:"user@google.com",
    upi:"user@ybl"
}
let usertwo = userone
usertwo.email = "navya"
console.log(userone.email) // output= navya
console.log(usertwo.email)// output = navya case of heap memory where output changes and the
                          // original value also changes(reference)







