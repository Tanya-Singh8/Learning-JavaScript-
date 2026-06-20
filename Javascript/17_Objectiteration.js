const myObject={
    js:'javascript',
    cpp:'C++',
    rb:"ruby",
    swift:"swift by apple"

}

for(const key in myObject){
    // console.log(myObject[key])
    console.log(`${key} shortcut is for ${myObject[key]}`)
}

const programming=["js","rb","py","java","cpp"]
for(const key in programming){
    console.log(programming[key])
}

//*************************for each loop***********************

const coding=["js","ruby","java","python","cpp"]

// coding.forEach(function (val){
//     console.log(val)
// })

// coding.forEach( (items)=>{
//     console.log(items)
// })

function printMe(item){
    console.log(item);
}

coding.forEach(printMe)

const myCoding=[
    {languageNmae:"javascript",
     languageFileName:"js"
    },

     {languageNmae:"java",
     languageFileName:"jv"
    },

     {languageNmae:"phython",
     languageFileName:"ph"
    }

]
myCoding.forEach((items)=>{
    console.log(items.languageNmae)
})




