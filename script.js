const cells = document.getElementsByClassName("cell");
let player = "O";
let isActive = true;
let count = 0;

function restart() {
    window.location = "index.html";
}

function playerclick(idx) {
    if (!isActive || cells[idx].innerHTML !== "") return;

    cells[idx].innerHTML = player;
    count++;

    checkWinner();

    if (!isActive) return;

    if (player === "O") player = "X";
    else player = "O";

    document.getElementById("Turn").innerHTML = player + "'s turn";

    if (count === 9) {
        document.getElementById("Turn").innerHTML = "Match drawn";
        isActive = false;
    }
}

function checkWinner() {
    const winningCombinations = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    for (const combination of winningCombinations) {
        const [a, b, c] = combination;

        if (
            cells[a].innerHTML === player &&
            cells[b].innerHTML === player &&
            cells[c].innerHTML === player
        ) {
            document.getElementById("Turn").innerHTML = player + " won the match";
            alert(player + " won the match");
            isActive = false;
            return;
        }
    }
}