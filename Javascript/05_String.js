const nameM="Tanya"
const repoCount=1

//console.log(nameM+repoCount+"Value");

console.log(`Hello my name is ${nameM} and my repo count is ${repoCount}`)

const gameName=new String ('Tanya')
console.log(gameName)

console.log(gameName[0])

console.log(gameName.__proto__)
console.log(gameName.length)
console.log(gameName.toUpperCase())
console.log(gameName.charAt(2))
console.log(gameName.indexOf('t')) 

const newString=gameName.substring(0,3);  //=>we can only give +ve value
console.log(newString);

// const newSstring=gameName.slice(0,4);  //=>we can also give negative value it will reverse
const newSstring=gameName.slice(-4,0); 
console.log(newSstring)

const newNmae="   Tanya "
console.log(newNmae)
console.log(newNmae.trim())