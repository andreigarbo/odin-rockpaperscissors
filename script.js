const rock = "rock"
const scissors = "scissors"
const paper = "paper"

const COMPUTERWON = "COMPUTERWON"
const HUMANWON = "HUMANWON"
const DRAW = "DRAW"

function getComputerChoice(){
    let randomValue = Math.random();
    if (randomValue < 0.33)
        return rock
    else if (randomValue >= 0.33 && randomValue < 0.66)
        return paper
    else 
        return scissors
}

function getUserChoice(){
    let userSelection = prompt("Enter your selection: ").toLowerCase()
    while (!(userSelection == rock || userSelection == paper || userSelection == scissors))
        userSelection = prompt("Not a valid selection\nEnter your selection: ").toLowerCase()
    return userSelection
}

function playRound(humanChoice, computerChoice){
    if ( 
        (humanChoice == rock && computerChoice == rock) || 
        (humanChoice == paper && computerChoice == paper) || 
        (humanChoice == scissors && computerChoice == scissors)
    ) {
        roundsPlayed += 1;
        draws += 1;
        console.log(`Draw! You both picked ${humanChoice}`);
        result.textContent = "Result: Draw!";
    }
    else if (
        (humanChoice == paper && computerChoice == scissors) ||
        (humanChoice == rock && computerChoice == paper) ||
        (humanChoice == scissors && computerChoice == rock)
    ) {
        roundsPlayed += 1; 
        computerScore += 1;
        result.textContent = "Result: You lost!";
        console.log(`You lost! ${computerChoice} beats ${humanChoice}`);
    } else {
        roundsPlayed += 1;
        humanScore += 1;
        result.textContent = "Result: You won!";
        console.log(`You won! ${humanChoice} beats ${computerChoice}`);
    }

    computerPicked.textContent = `Computer picked: ${computerChoice}`;
    humanPicked.textContent = `Human picked: ${humanChoice}`;

    computerScoreDiv.textContent = computerScoreDiv.textContent.slice(0, -1) + computerScore;
    humanScoreDiv.textContent = humanScoreDiv.textContent.slice(0, -1) + humanScore;
    drawScoreDiv.textContent = drawScoreDiv.textContent.slice(0, -1) + draws;

    if (roundsPlayed == 5) {
        alert ("Played 5 games!");
        humanScore = 0;
        computerScore = 0;
        draws = 0;
        roundsPlayed = 0;

        computerPicked.textContent = "Computer picked: ";
        humanPicked.textContent =  "Human picked: ";
        result.textContent = "Result: ";

        computerScoreDiv = "Computer Score: 0";
        humanScoreDiv.textContent = "Human Score: 0";
        drawScoreDiv.textContent = "Draws: 0";

        console.log(humanScore);
        console.log(computerScore);
        console.log(draws);
        console.log(roundsPlayed);
    }
}

let humanScore = 0;
let computerScore = 0;
let draws = 0;
let roundsPlayed = 0;

let humanScoreDiv = document.querySelector("#humanScore");
let computerScoreDiv = document.querySelector("#computerScore");
let drawScoreDiv = document.querySelector("#drawScore");
let buttons = document.querySelectorAll(".selectionButton");

let resultsDiv = document.querySelector(".results");

let computerPicked = document.createElement("div");
let humanPicked = document.createElement("div");
let result = document.createElement("div");

computerPicked.textContent = "Computer picked: ";
humanPicked.textContent = "Human picked: ";
result.textContent = "Result: ";

resultsDiv.append(computerPicked);
resultsDiv.append(humanPicked);
resultsDiv.append(result);

for (let button of buttons) {
    button.addEventListener('click', () => {
        let computerChoice = getComputerChoice();
        let humanChoice = button.textContent.toLowerCase();
        playRound(humanChoice, computerChoice);
    });
}