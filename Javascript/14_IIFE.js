//Immediately Invoked Functtion Expression(IIFE)


(function chai(){
    //named IIFY
    console.log('DB CONNECTED')
})();
 //(function declaration)(function call)

 ((name)=>{
    console.log(`DB CONNECTED two ${name}`)
})('tanya');