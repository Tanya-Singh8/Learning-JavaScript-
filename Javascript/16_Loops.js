//*****************************for*****************************

for(let i=0; i <= 10; i++){
    const element=i;
    console.log(element);
}

for(let i=0;i<10;i++){
    console.log(`outer loop ${i}`)
    for(let j=0;j<10;j++){
        console.log(`inner loop ${j}`)
    }
}

let arr=["flash" , "Batman", "Superman"]
for(let i=0;i<arr.length;i++){
    console.log(arr[i])
}

//*************************break and continue*********************

for(let i=1;i<=10;i++){
    if(i==5){
        console.log(`Detected 5`)
        break
    }
    console.log(`value of i is ${i}`)
}

for(let i=1;i<=10;i++){
    if(i==5){
        console.log(`Detected 5`)
        continue
    }
    console.log(`value of i is ${i}`)
}

//***********************While Loop******************************

let index=0
while(index<=10){
    console.log(`value of index is ${index}`)
    index=index+2
}


let myArray=['flash','Batman','superman']
let arrr=0
while(arrr<myArray.length){
     console.log(`value is ${myArray[arrr]}`);
     arrr++;
}


//*******************do while**********************/

let score=11
do{
    console.log(`score is ${score}`) 
    score++
}while(score<10);


//****************HIGH ORDER ARRAY LOOP****************/

//For of Loop
const Arr=[1,2,3,4,5]

for(const num of Arr){
    console.log(num);
}

const greetings="Hello World!"
for(const greet of greetings){
    console.log(`Each char is ${greet}`)
}

//***********************Maps******************/
/*for in maps pe kaam ni kerta*/ 
const map=new Map()
map.set('IN', "India")
map.set('USA', "United States of America")
map.set('Fr', "France")
map.set('IN', "India")

console.log(map)

for(const [key, value] of map){
    console.log(key,':-',value);
}

const myObject={
    game1:'NFS',
    game2:'Spiderman'
}

// for(cont [key, value] of myObject ){
//     console.log(key,':-',value);
// }  /*object pe ye kaam ni kerta iterate kerne pe*/

//for in loop
const programming=["js","rb","py","java","cpp"]
for(const key in programming){
    console.log(programming[key])
}

