changeText = (tag, text) => {
    let element = document.querySelector(tag);
    element.innerHTML = text;
    
    if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}

generateRandomNumber = () => {
    let chosenNumber = parseInt(Math.random() * limitNumber + 1);
    let amountChosenNumbers = triedNumbers.length;

    if (amountChosenNumbers == limitNumber)
    {
        triedNumbers = [];
    }

    if (triedNumbers.includes(chosenNumber)){
        return generateRandomNumber();
    } else {
        triedNumbers.push(chosenNumber);
        return chosenNumber;
    }
}

verifyGuess = () => {
    let guess = document.querySelector('input').value;

    if (guess == secretNumber) {
        changeText('h1', 'You Won');
        
        let gameOverMessage = `You have found the secret number after ${guessCount} ${guessCount > 1 ? 'guesses' : 'guess'}!`; 
        changeText('p', gameOverMessage);
        
        document.getElementById('restart').removeAttribute('disabled');
    } else {
        let tipMessage = `The secret number is ${guess > secretNumber ? 'less': 'greater'} than ${guess}`;
        changeText('p', tipMessage);
        guessCount++;
    }
}

cleanInput = () => {
    let input = document.querySelector('input');
    input.value = '';
}

showInitMessage = () => {
    changeText('h1', 'Secret Number Game!');
    changeText('p', 'Pick a number between 1 and 100');
}

restartGame = () => {
    secretNumber = generateRandomNumber();
    guessCount = 1;
    cleanInput();
    showInitMessage();
    document.getElementById('restart').setAttribute('disabled', true);
}

let triedNumbers = [];
let limitNumber = 10;
let secretNumber = generateRandomNumber();
let guessCount = 1;

showInitMessage();




