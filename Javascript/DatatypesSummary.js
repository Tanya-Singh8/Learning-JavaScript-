//Primitive

//7types:String,Number,Boolean,null,undefined,Symbol,
// BigInt


const score=100
const scoreValue=100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id=Symbol('123')
const anotherId=Symbol('123');

console.log(id==anotherId);

// const bigNumber=34567431467879896n

//Reference (Non primitive)

//Arrays,Objects,Functions

const marvel=["CaptainAmerica", "IronMan",  "Wonda"]

let myObj={
    name:"Tanya",
    age:22,
}

const myFunction=function(){
    console.log("Hello Baccha");
}

console.log(typeof outsideTemp)
console.log(typeof marvel)
console.log(typeof myFunction)

//https://262.ecma-international.org/5.1/#sec-11.4.3

//************************************************

//stack(Primitive)=>copy,Heap(Non-Primitive)=>reference, change in original value  

let myYoutubename="MeBeingME"

let anothername=myYoutubename
anothername="Tanya"
console.log(myYoutubename)
console.log(anothername)


//Heap Concept
let userOne={
    email:"user@google.com",
    upi:"user@ybl"
}

let userTwo=userOne

userTwo.email="tanya@google.com"

console.log(userOne.email)
console.log(userTwo.email)
