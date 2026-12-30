export function displayBoard(player){
    let boardDiv;

    if (player.type === "player"){
        boardDiv = document.getElementById("player-board");
    } else {
        boardDiv = document.getElementById("enemy-board");
    }

    boardDiv.textContent = '';

    // rows and cols are the same so either one doesn't matter.
    const size = player.gameboard.maxCols;

    //set the column size here for the board
    boardDiv.style.setProperty("--cols", size);

    // Loop over the gameboard and fill out the cells
    for (let i = 0; i < size; i++){
        for (let j = 0; j < size; j++){
            let cell;

            if (player.type === "player"){
                cell = document.createElement('div');
            } else {
                cell = document.createElement('button');
            }

            //Cell colors default to water
            cell.classList.add("cell");

            const space = player.gameboard.board[i][j];

            if ((space.ship !== null)
              && (player.type === "player")){
                cell.classList.add("is-ship");
            }

            if ((space.ship === null)
              && (space.targeted)){
                cell.classList.add("is-miss");
                cell.disabled = true;
            }

            if ((space.ship !== null)
              && (space.targeted)){
                cell.classList.add("is-hit");
                cell.disabled = true;
            }

            if ((space.ship !== null)
              && (space.ship.isSunk())){
                cell.classList.add("is-sunk");
            }

            cell.dataset.row = i;
            cell.dataset.column = j;

            boardDiv.append(cell);
        }
    }
}

export function disableBoard(){
    document.getElementById("enemy-board").classList.add("is-disabled");
}

export function enableBoard(){
    document.getElementById("enemy-board").classList.remove("is-disabled");
}