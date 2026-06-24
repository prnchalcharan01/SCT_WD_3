const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

const xScoreDisplay = document.getElementById("xScore");
const oScoreDisplay = document.getElementById("oScore");

const restartBtn = document.getElementById("restart");

let board = ["","","","","","","","",""];

let currentPlayer = "X";

let gameActive = true;

let xScore = 0;
let oScore = 0;

const winningConditions = [
    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]
];

function handleCellClick(){

    const index = this.dataset.index;

    if(board[index] !== "" || !gameActive){
        return;
    }

    board[index] = currentPlayer;

    this.textContent = currentPlayer;

    this.classList.add(currentPlayer.toLowerCase());

    checkWinner();
}

function checkWinner(){

    let roundWon = false;

    for(let condition of winningConditions){

        const [a,b,c] = condition;

        if(
            board[a] &&
            board[a] === board[b] &&
            board[a] === board[c]
        ){
            roundWon = true;
            break;
        }
    }

    if(roundWon){

        statusText.textContent =
        `Player ${currentPlayer} Wins! 🎉`;

        gameActive = false;

        if(currentPlayer === "X"){
            xScore++;
            xScoreDisplay.textContent = xScore;
        }else{
            oScore++;
            oScoreDisplay.textContent = oScore;
        }

        return;
    }

    if(!board.includes("")){

        statusText.textContent = "Draw Game 🤝";
        gameActive = false;
        return;
    }

    currentPlayer =
    currentPlayer === "X" ? "O" : "X";

    statusText.textContent =
    `Player ${currentPlayer}'s Turn`;
}

function restartGame(){

    board = ["","","","","","","","",""];

    currentPlayer = "X";

    gameActive = true;

    statusText.textContent =
    "Player X's Turn";

    cells.forEach(cell=>{
        cell.textContent="";
        cell.className="cell";
    });
}

cells.forEach(cell=>{
    cell.addEventListener(
        "click",
        handleCellClick
    );
});

restartBtn.addEventListener(
    "click",
    restartGame
);