let box = document.querySelectorAll(".cell");
let status = document.getElementById("status");
let scoreDisplay = document.getElementById("score");
let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let score = { X: 0, O: 0 };
let running = false;

function checkWin() {
    const windingCombinations = [
        [0,1,2], [3,4,5], [6,7,8], // rows
        [0,3,6], [1,4,7], [2,5,8], // columns
        [0,4,8], [2,4,6] // diagonals
    ];
    return windingCombinations.some(combination => {
        const [a, b, c] = combination;
        return board[a] && board[a] === board[b] && board[a] === board[c];
    });

}
 function checkDraw() {
    return board.every(cell => cell !== "");

 }
function updateScore() {
    scoreDisplay.textContent = `${score.X} - ${score.O}`;

}
function resetGame() {
        currentPlayer = "X";
        board = ["", "", "", "", "", "", "", "", ""];
        status.textContent = `${currentPlayer}'s turn`;
        box.forEach(cell => cell.textContent = "");
        running = true;
}
function cellClicked() {
    const index = this.getAttribute("data-index");
        if(board[index] !== "" || !running) {
            return;
        }
        board[index] = currentPlayer;
        this.textContent = currentPlayer;
        if(checkWin()) {
            status.textContent = `${currentPlayer} wins!`;
            score[currentPlayer]++;
            updateScore();
            running = false;
        }
        else if(checkDraw()) {
            status.textContent = "It's a draw!";
            running = false;
        }
        else {
            currentPlayer = currentPlayer === "X" ? "O" : "X";
            status.textContent = `${currentPlayer}'s turn`;
        }
}
function startGame() {
    box.forEach(cell => cell.addEventListener("click", cellClicked));
    document.getElementById("reset-button").addEventListener("click", resetGame);
    status.textContent = `${currentPlayer}'s turn`;
    running = true;
}
startGame();