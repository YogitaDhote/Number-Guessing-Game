let randomNumber = Math.floor(Math.random() * 10) +1

const submit = document.getElementById("btn")
const userInput = document.getElementById("userInput")
const priviosGuess = document.querySelector('.Pguess')
const remainingGuess = document.querySelector('.Rguess')
const lowORhi = document.querySelector('#lowHi')
const resultParas = document.querySelector('#resultParas')

let playGame = true;

let allGuesses = []
let attempt = 1;

let newGameBtn = document.createElement('button')
if(playGame){
    submit.addEventListener("click",function(e){
        e.preventDefault()
        let guess = userInput.value
        validateGuess(guess);
        console.log(guess);
        console.log(randomNumber);
    })
}

function validateGuess(guess){
    if(isNaN(guess)){
        alert('Please enter valid number ! ')
    }else if(guess<1){
        alert('Number is Less than 1 ')
    }else if (guess > 100){
        alert('Number is greater than 100 ')
    }else{
        allGuesses.push(guess)
        userInput.value = " "
        priviosGuess.innerHTML += `${guess}  `
        remainingGuess.innerHTML = 10-attempt;
        attempt++;
        checkGuess(guess)
        if(attempt>10){
            displayMessage(`😔Sorry You loss Game Random Number is ${randomNumber}`)
            endGame()
        }
    }
}

function checkGuess(guess){
    if(guess == randomNumber){
        displayMessage(`🥳Congratulation🎉 Right Guess which is ${randomNumber}`)
        endGame()
    }else if( guess <randomNumber){
        displayMessage('Your guess is Too Low :) ')
    }else if(guess > randomNumber){
        displayMessage('Your guess is Too High :) ')
    }
}

function displayMessage(message){
    lowORhi.innerHTML = message
}

function endGame(){
    playGame= false
    userInput.setAttribute('disabled' , '')
    newGameBtn.innerHTML = "New Game";
    resultParas.appendChild(newGameBtn)
    newGame();
}
function newGame(){
    newGameBtn.addEventListener("click",function(e){
    randomNumber = Math.floor(Math.random() * 10) +1;
    priviosGuess.innerHTML = "";
    allGuesses = [];
    remainingGuess.innerHTML = 11;
    attempt=1;
    remainingGuess.innerHTML = 11-attempt;
    lowORhi.innerHTML = ""
    userInput.removeAttribute('disabled','');
    resultParas.removeChild(newGameBtn)
    playGame = true;
    });
}