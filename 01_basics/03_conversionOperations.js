let score ="33abc"// 
console.log(typeof score) // if score ="33" output = string,  if 33 was given then output would have been number
// for "33abc" output will be string
let valueinnumber = Number(score)
console.log(typeof valueinnumber); // output = number even if we have abc in score it will give number
console.log(valueinnumber); // output = NaN 
// if score=null output=object
                       //number
                       //0

// if score = undefined , output = undefined
                                   // number
                                   //NaN

// NOTE:
//"33" => 33
//"33abc" => NaN
// true => 1; false=> 0

let isLoggedin = 1
let booleanisloggedin = Boolean(isLoggedin);
console.log(booleanisloggedin); // output = true

// 1=>true;0=>false;
//""=>false
//" "=>true
//"hitest"=>true

let somenumber =33
let stringnumber=String(somenumber)
console.log(typeof stringnumber)// string
console.log(stringnumber)//output= 33


//**********************************operations ******************************************//
let str1 = "hello"
let str2=" hitesh"
let str3= str1 + str2
console.log(str3);


console.log("1"+2)// output =12
console.log(1+"2")//output=12
console.log("1"+2+2)//output =122
console.log(1+2+"2")//output=32

console.log(+""); // output=0     (true+)=gives error
console.log(+true);//output=1

let gamecounter =100;
++gamecounter;
console.log(gamecounter); // output 101


/* 1.console.log(null > 0); // false
Comparison (>) converts null to a number before comparing.

null is converted to 0.

0 > 0 is false.

2. console.log(null == 0); // false
The equality check (==) does not convert null to a number.

null is only equal to undefined in loose equality (==), not to numbers.

So, null == 0 is false.

3. console.log(null >= 0); // true
The >= comparison also converts null to a number (0).

It becomes 0 >= 0, which is true*/

//****************************************** */ prefix and postfix in js mdn



