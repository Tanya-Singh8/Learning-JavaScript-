const user={
    username:"tanya",
    price:999,

    welcomeMessage:function(){
        console.log(`${this.username},welcome to website`)
        // console.log(this)
    }
}

// user.welcomeMessage()
// user.username="Nikki"
// user.welcomeMessage()
 console.log(this)

//  function one(){
//      console.log(this)
//  }
//  one()

//  function chai(){
//     let username="Tanya"
//     console.log(this.username)
//  }
//  chai()

//  const chai=function(){
//      let username="Tanya"
//      console.log(this.username)
//  }
//  chai()

// const chai=()=>{
//      let username="Tanya"
//      console.log(this)
//  }
//  chai()

//  const add=(num1,num2)=>{
//     return num1+num2
//  }

//  console.log(add(3,4))

//   const add=(num1,num2)=> num1+num2
//   console.log(add(3,4))

const add=(num1,num2)=> (num1+num2)
  console.log(add(3,4))
