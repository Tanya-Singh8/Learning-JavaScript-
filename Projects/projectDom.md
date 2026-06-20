# Project related to Dom

## project link
[click here](https://stackblitz.com/edit/dom-project-chaiaurcode-vnpupasv?file=index.html)

# Solution code

## project 1
```javascript
console.log("Tanya")
const buttons=document.querySelectorAll('.button');
const body=document.querySelector('body');

buttons.forEach(function (button){
  console.log(button);
  button.addEventListener('click',function(e){
    console.log(e)
    console.log(e.target)
    if(e.target.id==='grey'){
      body.style.backgroundColor=e.target.id;
    }
    if(e.target.id==='white'){
      body.style.backgroundColor=e.target.id;
    }
    if(e.target.id==='blue'){
      body.style.backgroundColor=e.target.id;
    }
    if(e.target.id==='yellow'){
      body.style.backgroundColor=e.target.id;
    }
  })
})

```

## project 2 solution

``` javascript
const form = document.querySelector('form');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const height = parseInt(document.querySelector('#height').value);
  const weight = parseInt(document.querySelector('#weight').value);
  const results = document.querySelector('#results');

  if (height===''||isNaN(height) || height <= 0) {
    results.innerHTML = `Please give a valid height`;
  } else if (weight===''||isNaN(weight) || weight <= 0) {
    results.innerHTML = `Please give a valid weight`;
  } else {
    const bmi = (weight / ((height * height) / 10000)).toFixed(2);
    results.innerHTML = `<span>${bmi}</span>`;
  }
});


```

## project 3 solution

```javascript
const clock=document.getElementById('clock')
 setInterval(function(){
   let date=new Date();
   clock.innerHTML=date.toLocaleTimeString();
 },1000)

```

## project 4 solution

```javascript
let randmonNumber=parseInt(Math.random() * 100 + 1);

const submit=document.querySelector('#subt')
const userInput=document.querySelector('#guessField');
const guessSlot=document.querySelector('.guesses')
const remaining=document.querySelector('.lastResult')
const lowOrHi=document.querySelector('.lowOrHi')
const startOver=document.querySelector('.resultParas')

const p=document.createElement('p')

let prevGuess=[]
let numGuess=1;

let playGame=true;

if(playGame){
  submit.addEventListener('click',function(e){
    e.preventDefault()
    const guess=parseInt(userInput.value)
    console.log(guess)
    validateGuess(guess)
  })
}

function validateGuess(guess){
  if(isNaN(guess)){
    alert('Please enter valid number')
  }else if(guess<1){
    alert('Please enter number more than one')
  }
  else if( guess>100){
    alert('Please enter number less than 100')
  }else{
    prevGuess.push(guess)
    if(numGuess===11){
      displayGuess(guess)
      displayMessage(`Game over, Random number was ${randmonNumber}`)
      endGame()
    }else{
      displayGuess(guess)
      checkGuess(guess)
    }
  }
}
function checkGuess(guess){
  if(guess==randmonNumber){
    displayMessage(`you guessed it right ${randmonNumber}`)
    endGame()
  }else if(guess<randmonNumber){
    displayMessage(`number is too low`)
  }else if(guess<randmonNumber){
    displayMessage(`number is too high`)
  }
}

function displayGuess(guess){
  userInput.value=''
  guessSlot.innerHTML+=`${guess} `
  numGuess++;
  remaining.innerHTML=`${11-numGuess}`

}

function displayMessage(message){
  lowOrHi.innerHTML=`<h2>${m=message}</h2>`
}

function newGame(){
 const newGameButton=document.querySelector('#newGame')
 newGameButton.addEventListener('click',function(e){
   randmonNumber=parseInt(Math.random() * 100 + 1);
   prevGuess=[]
   numGuess=1
   guessSlot.innerHTML=''
   remaining.innerHTML=`${11-numGuess}`
   userInput.removeAttribute('disabled')
   startOver.removeAttribute(p)
   playGame=true;
 })
}

function endGame(){
  userInput.value=''
  userInput.setAttribute('disabled','')
  p.classList.add('button')
  p.innerHTML=`<h2 id="newGame">Start new Game</h2>`;
  startOver.appendChild(p)
  playGame=false
  newGame()
}

```
## project 6 solution

```javascript
const randomColor=function(){
  const hex="0123456789ABCDEF"
  let color='#'
  for(let i=0; i<6;i++){
      color+=hex[Math.floor(Math.random()*16)];
  }
  return color;
}

let intervalId;
const startchangingColor=function(){

  if(!intervalId){
  intervalId=setInterval(changeColor,1000)
  }

  function changeColor(){
    document.body.style.background=randomColor()
  }
}

const stopchangingColor=function(){
  clearInterval(intervalId)
  intervalId=null;
}
document.querySelector('#start').addEventListener('click',startchangingColor)
document.querySelector('#stop').addEventListener('click',stopchangingColor)

```

## project 5 solution
```javascript

const insert=document.getElementById('insert')
window.addEventListener('keydown',(e)=>{
  insert.innerHTML=`
  <div class='color'>
  <table>
  <tr>
  <th>keys</th>
  <th>keycolor</th>
  <th>Code</th>
  </tr>
  <tr>
  <td>${e.key ===' ' ? 'space':e.key}</td>
  <td>${e.keyCode}</td>
  <td>${e.code}</td>
  </tr>
  </table>
  </div?`
})

```


