import { Ship } from "./ship.js";
import { randomInt } from "./utils.js";

export class Gameboard {
    board = [];
    maxRows;
    maxCols;
    shipList = [];

    //Create a 2D array that represents the game board
    constructor(rows = 10, columns = 10) {
        //Set the board bounds based on the size
        this.maxRows = rows;
        this.maxCols = columns;

        for (let i = 0; i < rows; i++){
            this.board[i] = [];
            for (let j = 0; j < columns; j++){
                this.board[i][j] = {
                    ship: null,
                    targeted: false
                } 
            }
        }
    }
    
    placeShip(length, start, direction){
        const ship = new Ship (length);
        
        let row = start[0];
        let col = start[1];

        const shipCoordinates = [];

        // Loop through length times checking that the 
        // coordinates for the ship are valid
        for (let i = 0; i < length; i++){
            if (i !== 0){
                //Create new coordinates depending on direction
                if (direction === "vertical"){
                    row += 1;
                } else {
                    col += 1;
                }
            }

            // test that the coordinates are valid
            if (this.testCoordinatesInBounds(row, col)
              && (this.testCoordinatesAreEmpty(row, col))){
                shipCoordinates.push([row, col]);
            } else {
                return false;
            }
        }

        for (let coord of shipCoordinates){
            this.board[coord[0]][coord[1]].ship = ship;
        }
        
        this.shipList.push(ship);
        return true;
    }

    testCoordinatesInBounds(row, col){
        return((col >= 0 && col < this.maxCols) && (row >= 0 && row < this.maxRows));
    }

    testCoordinatesAreEmpty(row, col){
        return(!this.board[row][col].ship);
    }

    receiveAttack(row, col) {

        // Verify the space is on the board
        if (!this.testCoordinatesInBounds(row, col)){
            return Messages.OUTOFBOUNDS;
        }

        const location = this.board[row][col];

        // Return if space has already been targeted
        if (location.targeted){
            return Messages.ALREADYTARGETED;
        }

        // Space has been targeted now so mark it.
        location.targeted = true;

        // if the target is a ship, hit, and then send back 
        // return code showing just a hit or hit and sunk
        if (location.ship !== null){
            location.ship.hit();
            if (location.ship.isSunk()){
                return Messages.SUNK;
            } else {
                return Messages.HIT;
            }
        }

        // space was targeted but nothing hit
        return Messages.MISS;
    }

    testAllShipsSunk(){
        if (this.shipList.length === 0){
            return false;
        }

        for (const ship of this.shipList){
            if (!ship.isSunk()){
                return false;
            }
        }
        return true;
    }

    // Keep picking a random start and direction for each ship until
    // placeShip accepts it (it returns false if off the board or overlapping)
    placeShipsRandomly(lengths) {
        for (const length of lengths) {
            let placed = false;
            while (!placed) {
                const row = randomInt(this.maxRows);
                const col = randomInt(this.maxCols);
                const direction = Math.random() < 0.5 ? "horizontal" : "vertical";
                placed = this.placeShip(length, [row, col], direction);
            }
        }
    }
}

export const Messages = Object.freeze({
    OUTOFBOUNDS: "outOfBounds",
    ALREADYTARGETED: "alreadyTargeted",
    SUNK: "sunk",
    HIT: "hit",
    MISS: "miss"
})