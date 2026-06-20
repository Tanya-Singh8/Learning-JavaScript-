//An object in js is a collection of key-value pairs
//keys-->called properties
//values-->can be anything(number,string,function,array even another object)
//objects are mutable
//objects are stored by reference

//loop through objects
//for(let key in person){
//console.log(KeyboardEvent,person[key])}






//<-------------------------------------------------------------------------------->



//singleton
//object.create


//objects literals
const JsUser={
    name:"Tanya",
    "full name":"Tanya Singh",
    age:21,
    location:"Vranasi",
    email:"tanyasinghk24@gmail.com",
    isLoggedIn:false,
    lastLoginDays:["Monday","Sunday"]

}

console.log(JsUser.email)
console.log(JsUser["email"])
console.log(JsUser["full name"])

JsUser.email="tanyachatgpt@gmail.com"
console.log(JsUser)
Object.freeze(JsUser)
JsUser.email="tanyamicrosoft@gmail.com"
console.log(JsUser)