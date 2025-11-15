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
        console.log(`Draw! You both picked ${humanChoice}`);
        return DRAW;
    }
    else if (
        (humanChoice == paper && computerChoice == scissors) ||
        (humanChoice == rock && computerChoice == paper) ||
        (humanChoice == scissors && computerChoice == rock)
    ) {
        console.log(`You lost! ${computerChoice} beats ${humanChoice}`);
        return COMPUTERWON;
    } else {
        console.log(`You won! ${humanChoice} beats ${computerChoice}`);
        return HUMANWON;
    }
}

function playGame() {
    let matchResult = null
    for (let i = 0; i <= 4; i++) {
        matchResult = playRound(getUserChoice(), getComputerChoice())
        if (matchResult == COMPUTERWON) {
            computerScore += 1
        } else if (matchResult == HUMANWON) {
            humanScore += 1
        } else if (matchResult == DRAW) {
            draws += 1
        }
    }
    console.log(`Human scored: ${humanScore}`)
    console.log(`Computer score: ${computerScore}`)
    console.log(`Draws: ${draws}`)
}


let humanScore = 0
let computerScore = 0
let draws = 0

playGame()