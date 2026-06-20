//if
const isUserloggedIn=true

if(2!=3){
    console.log("executed")
}

//<,>,<=,>=,==,!=,===,!==

const score=50
if(score>100){
    let power="fly"
    console.log(`User Power:${power}`)
}else{
    console.log("Teleportaion")
}

const month=2
switch(month){
    case 1:console.log("Jan")
    break;
    case 2:console.log("Feb")
    break;
    case 3:console.log("March")
    break;
    default:console.log("Invalid input")
    break;
}

//Truthy VALUE & Falsy VALUE

const userEmail="Tanya@jfwkg"
if(userEmail){
    console.log("Got user email")
}else{
    console.log("Enter user email")
}


//Falsy value-> false, 0, -0, BigInt 0n,"", null, undefined, NaN
//Truthy value->"0", 'false'," ",[],{},function(){}

let arr=[]
if(arr){
    console.log("we have an array")
}else{
    console.log("we dont have an array")
}
 
if(arr.length===0){
    console.log("empty array")
}else{
    console.log("array")
}


const emptyObj={}
if(Object.keys(emptyObj).length===0){
    console.log("Object is emoty");
}

//Nullish Coalescing operator(??):null  undefined

let val1;
// val1=5??10
// val1=null??10
val1=undefined??15
console.log(val1)
