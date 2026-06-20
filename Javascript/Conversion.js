let score=33
let scoreT="33abc" //this is not a number

console.log(typeof score);
console.log(typeof (scoreT));

let valueInNumber=Number(scoreT)
console.log(typeof valueInNumber)
console.log(valueInNumber)

//"33" =>33
//"33abc"=>NaN
//true=>1; false=>0

//1=>true; 0=>false
//""=>false
//"hitesh"=>true


//******************************* Operations *******************

let value=3;
let negVlaue=-value;
console.log(negVlaue);

console.log("1"+2);
console.log(1+"2");
console.log("1"+2+2);//string first then sabhi ko string me con
console.log(1+2+"2");//string last toh sabhi ko phele me conversion

console.log((3+4)*5%3);

console.log(+true);
console.log(+"");