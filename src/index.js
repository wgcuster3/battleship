import "./styles.css";
import { Gameboard, Messages } from "./gameboard.js";
import { displayBoard, disableBoard, enableBoard } from "./display.js";
import { Player } from "./player.js";
import { randomInt } from "./utils.js";

 if (process.env.NODE_ENV !== 'production') {
   console.log('Looks like we are in development mode!');
 }

// Set the default board size to 10x10
const boardSize = 10;

//Create the human and computer players
const player = new Player(new Gameboard(boardSize, boardSize), "player");
const enemy = new Player(new Gameboard(boardSize, boardSize), "enemy");

//can be placing, playing, or over, can set up like Messages
const Phases = Object.freeze({
    PLACING: "placing",
    PLAYING: "playing",
    OVER: "over"
})

let gamePhase = Phases.PLACING;

// Standard fleet: carrier, battleship, cruiser, submarine, destroyer
const FLEET_LENGTHS = [5, 4, 3, 3, 2];
let fleetIndex = 0;

// Buttons on the page
const newGameBtn = document.getElementById("new-game-btn");
const playAgainBtn = document.getElementById("play-again-btn");
const randomBtn = document.getElementById("random-btn");
const startBtn = document.getElementById("start-btn");
const rotateBtn = document.getElementById("rotate-btn");

const directionLabel = document.getElementById("direction-label");
let direction = "horizontal";
const statusText = document.getElementById("status");
const placementPanel = document.getElementById("placement");

// Boards
const playerBoard = document.getElementById("player-board");
const enemyBoard = document.getElementById("enemy-board");

// Dialog variables
const dialog = document.getElementById("game-over");
const dialogMsg = document.getElementById("game-over-message");

newGameBtn.addEventListener("click", function() {
    newGame();
});

playAgainBtn.addEventListener("click", function() {
    newGame();
});

randomBtn.addEventListener("click", function() {
    fleetIndex = 0;
    player.gameboard = new Gameboard(boardSize, boardSize);
    player.gameboard.placeShipsRandomly(FLEET_LENGTHS);
    displayBoard(player);
    startBtn.disabled = false;
    fleetIndex = FLEET_LENGTHS.length
});

startBtn.addEventListener("click", function() {
    startGame();
});

rotateBtn.addEventListener("click", function() {
    if (direction === "horizontal"){
        directionLabel.textContent = "Vertical"
        direction = "vertical"
    } else {
        directionLabel.textContent = "Horizontal"
        direction = "horizontal"
    }
});

function newGame() {
    gamePhase = Phases.PLACING;
    disableBoard();
    dialog.close();
    fleetIndex = 0;
    startBtn.disabled = true;
    placementPanel.hidden = false;

    // Create new gameboards for the players
    player.gameboard = new Gameboard(boardSize, boardSize);
    enemy.gameboard = new Gameboard(boardSize, boardSize);

    displayBoard(player);
    displayBoard(enemy);
}

function startGame(){
    placementPanel.hidden = true;
    enableBoard();
    // Place the ships on the board for the enemy
    enemy.gameboard.placeShipsRandomly(FLEET_LENGTHS);

    // Display the boards
    displayBoard(player);
    displayBoard(enemy);

    gamePhase = Phases.PLAYING;
}

function endGame(winner){
    gamePhase = Phases.OVER;
    disableBoard();

    if (winner === "player"){
        dialogMsg.textContent= "You win!";
    } else {
        dialogMsg.textContent= "Enemy wins...";
    }

    dialog.showModal();
}

//Set an eventlistener on the player board used for placing ships
playerBoard.addEventListener("click", function(e) {
    if (gamePhase !== Phases.PLACING) return;
    if (fleetIndex >= FLEET_LENGTHS.length) return;

    //Get space clicked on
    const selectedRow = Number(e.target.dataset.row);
    const selectedCol = Number(e.target.dataset.column);

    // Make sure a space was clicked and not the gaps 
    // in between
    if (Number.isNaN(selectedRow)) return;
    if (Number.isNaN(selectedCol)) return;
    
    const length = FLEET_LENGTHS.at(fleetIndex)
    const success = player.gameboard.placeShip(length, [selectedRow, selectedCol], direction);
  
    if (success){
        fleetIndex += 1;
        displayBoard(player);
        statusText.textContent = '';
    } else {
        statusText.textContent = "Invalid space, try again";
    }

    if (player.gameboard.shipList.length === FLEET_LENGTHS.length){
        startBtn.disabled = false;
    }

});

//Set an eventlistener on the enemy board that starts a round
enemyBoard.addEventListener("click", function(e) {
    if (gamePhase !== Phases.PLAYING) return;

    //Get space clicked on
    const selectedRow = e.target.dataset.row;
    const selectedCol = e.target.dataset.column;

    // Make sure a space was clicked and not the gaps 
    // in between
    if (!selectedRow) return;
    if (!selectedCol) return;

    const msg = enemy.gameboard.receiveAttack(selectedRow, selectedCol);
 
    // need to handle these
    if ((msg === Messages.OUTOFBOUNDS)
      || (msg === Messages.ALREADYTARGETED)){
        return;
    }
    
    // Only enemy board attacked so only it
    // needs redrawn;
    displayBoard(enemy);

    // Check if the player won
    if (enemy.gameboard.testAllShipsSunk()){
      endGame("player");
      return;
    }
    
    // Generate random places until it finds a place that
    // has not been hit.  Need to look into a better
    // way so it's more efficient with more spaces
    let enemyAttacked = false;

    while (!enemyAttacked) {
        const row = randomInt(player.gameboard.maxRows);
        const col = randomInt(player.gameboard.maxCols);
        
        const result = player.gameboard.receiveAttack(row, col);

        if ((result === Messages.SUNK)
          || (result === Messages.HIT)
          || (result === Messages.MISS)){
            enemyAttacked = true;
        }
    }

    displayBoard(player);

    // Check if the player won
    if (player.gameboard.testAllShipsSunk()){
        endGame("enemy");
        return;
    }
});

newGame();