const user ={
    username :"hitesh",
    price:999,

    welcomemessage : function(){
        console.log(`${this.username}, welcome to the website`)// this helps to write the current context 
        console.log(this);
    }

}
user.welcomemessage() // hitesh, welcome to the website
user.username ="sam" // context changes 
user.welcomemessage()// sam, welcome to the website (this happens becuase of "this" = keeps track of the current context)

console.log(this); // {}

 // output after writing console.log(this)


 /* hitesh, welcome to the website
{
  username: 'hitesh',
  price: 999,
  welcomemessage: [Function: welcomemessage]
}
sam, welcome to the website
{
  username: 'sam',
  price: 999,
  welcomemessage: [Function: welcomemessage]
}*/




function chai(){
    let username = hitesh
    console.log(this.username);// undefined
}
//chai()

const chai = function(){
    let username = hitesh
    console.log(this.username); // undefined;

}
//chai()
const chai=()=>{  //arrow function
    let username = "hitesh"
    console.log(this.username);//undefined;

}
//chai()

const addtwo =  (num1,num2)=>{
    return num1+num2

}
console.log(addtwo(3,4))



