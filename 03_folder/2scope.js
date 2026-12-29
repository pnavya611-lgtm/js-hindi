

var c =100

if (true){
    let a = 10;
    const b = 20;
    var c = 30 // if var =30 then throws an error

}
//console.log(a); // throws error
//console.log(b);  // throws error
//console.log(c);  //30  
// gives and 100 because it is global






function one(){
    const username = "hitesh"

    function two(){
        const website="youtube";
        console.log(username);
    }
    //console.log(website); // gives error since website is inside fucntion two cannot be accessed outside scope

    two()

}
//one()



if(true){
    const username = "hitesh";
    if(username == "hitesh"){
        const website = " youtube"
        console.log(username + website); // hitesh youtube
    }
    //console.log(website) // throws ans error 
    console.log(username);//hitesh
}

//console.log(username);// throws an error outsite the scope

//++++++++++++++++++++++++++++ interesting +++++++++++
console.log(addone(5))
function addone(num){
    return num +1
}
addone(5)


addtwo(5) // gives error cannot access addtwo 
const addtwo = function(num){ // expression or variable in which function is stored
    return num+1
}

