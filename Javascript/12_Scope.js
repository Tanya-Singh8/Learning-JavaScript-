// let a=10
// const b=20
// var c=30

var c=300
let a=900
if(true){
    let a=10
    const b=20
    var c=30
    console.log("INNER: ",a)
}
 console.log(a);
// console.log(b);
console.log(c);

// function one(){
//     const username="Tanya"

//     function two(){
//         const website="Youtube"
//         console.log(username)
//     }
//      console.log(website)
//     two()
// }
//  one()

 if(true){
    const username="Tanya"
    if(username==="Tanya"){
        const website="Youtube"
        console.log(username+website)
    }
    // console.log(website)
 }
//  console.log(username)

/**************************Interesting************************/

function addone(num){
    return num+1
}
console.log(addone(7))


// addTwo(7) error because variable me hold h lekin var baad me declare kiya h
const addTwo=function(num){
    return num+2
}

addTwo(7)