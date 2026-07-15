let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
    });
});

const drawGame = () => {
    console.log("Game was drawn");
};

const showWinner = (userWinner) => {
    if (userWinner) {
        console.log("User won");
    } else {
        console.log("Computer won");
    }
};

const playGame = (userChoice) => {
    const CompChoice = genCompChoice();
    // Implement game logic here

    if (userChoice === CompChoice) {
        drawGame();
    }else {
        let userWin = true;
        if (userChoice === "rock"){
            userWin = CompChoice === "paper" ? false : true;
        }else if (userChoice === "paper") {
            userWin = CompChoice === "scissors" ? false : true;
        }else {
            userWin = CompChoice === "rock" ? false : true;
        }
        showWinner(userWin);
    }
};

const genCompChoice = () => {
    const choices = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}


