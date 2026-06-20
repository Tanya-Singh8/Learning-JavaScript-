console.log("one")
console.log("two")

setTimeout(()=>{
    console.log("HELLO,three and four will not get affected by setTimeout")
},2000)
console.log("three")
console.log("four")