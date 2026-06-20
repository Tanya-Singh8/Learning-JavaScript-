//const tinderUser=new Object() singleton object

const tinderUser={}
tinderUser.id="123abz"
tinderUser.name="Nannyms"
tinderUser.isLoggedIn=false

console.log(tinderUser)

// Nested object
const regularUser={
    email:"nannyms@gmail.com",
    fullname:{
        userfullname:{
            firstname:"sam",
            lastname:"smith"
        }
    }
}

// how we access nested object----> console.log(regularUser.fullname.userfullname.firstname)

const obj1={1:"a",2:"b"}
const obj2={3:"a",4:"b"}

// const obj3={obj1,obj2}
// const obj3=Object.assign({},obj1,obj2)

const obj3={...obj1,...obj2}
console.log(obj3)


//Destructing Object
const course={
    coursename:"js in hindi",
    price:"999",
    courseInstructor:"Hitesh"

}

// const { courseInstructor}=course
// console.log(courseInstructor)
const { courseInstructor:Instructor}=course
console.log(Instructor)

//JSON

// {
//     "name":"hitesh",
//     "coursename":"js in hindi",
//     "price":"free on internet"

// }

[
    {},
    {},
    {},
    {}
]