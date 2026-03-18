let randomNumber;

function startGame() {
    let max = document.getElementById("maxNum").value;

    if (max === "" || max <= 0) {
        alert("Enter valid number");
        return;
    }

    randomNumber = Math.floor(Math.random() * max) + 1;

    document.getElementById("gameArea").style.display = "block";
    document.getElementById("message").innerText = "";
}

function checkGuess() {
    let guess = document.getElementById("guessInput").value;

    if (guess == randomNumber) {
        document.getElementById("message").innerText = "🎉 Correct! You win!";
    } 
    else if (guess < randomNumber) {
        document.getElementById("message").innerText = "📉 Too small! Try again";
    } 
    else {
        document.getElementById("message").innerText = "📈 Too large! Try again";
    }
}