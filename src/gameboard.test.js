import { Gameboard, Messages } from "./gameboard.js";

describe("placeShip", () => {
    test("check if horizontal ship fits", () => {
        const gameboard1 = new Gameboard();
        expect(gameboard1.placeShip(3, [2, 5], "horizontal")).toBe(true);
        expect(gameboard1.board[2][5].ship).toBe(gameboard1.shipList[0]);
        expect(gameboard1.board[2][6].ship).toBe(gameboard1.shipList[0]);
        expect(gameboard1.board[2][7].ship).toBe(gameboard1.shipList[0]);
    });

    test("check if vertical ship fits", () => {
        const gameboard2 = new Gameboard();
        expect(gameboard2.placeShip(3, [2, 5], "vertical")).toBe(true);
        expect(gameboard2.board[2][5].ship).toBe(gameboard2.shipList[0]);
        expect(gameboard2.board[3][5].ship).toBe(gameboard2.shipList[0]);
        expect(gameboard2.board[4][5].ship).toBe(gameboard2.shipList[0]);
    });

    test("check if horizontal ship can be placed off the right edge", () => {
        const gameboard3 = new Gameboard();
        expect(gameboard3.placeShip(3, [2, 9], "horizontal")).toBe(false);
    });

    test("check if vertical ship can be placed off the bottom edge", () => {
        const gameboard4 = new Gameboard();
        expect(gameboard4.placeShip(3, [9, 2], "vertical")).toBe(false);
    });

    test("check if cell next to ship is empty", () => {
        const gameboard5 = new Gameboard();
        gameboard5.placeShip(3, [3, 3], "horizontal")
        expect(gameboard5.board[3][6].ship).toBe(null);
    });

    test("check if ships overlap", () => {
        const gameboard6 = new Gameboard();
        gameboard6.placeShip(3, [3, 3], "horizontal")
        expect(gameboard6.placeShip(3, [3, 3], "vertical")).toBe(false);
        expect(gameboard6.shipList.length).toBe(1);
        expect(gameboard6.board[3][3].ship).toBe(gameboard6.shipList[0]);
    });
});

describe("receiveAttack", () => {
    test("check that only spaces on the board can be targeted", () => {
        const gameboard1 = new Gameboard();
        expect(gameboard1.receiveAttack(5,5)).toBe(Messages.MISS);
        expect(gameboard1.receiveAttack(0,0)).toBe(Messages.MISS);
        expect(gameboard1.receiveAttack(9,9)).toBe(Messages.MISS);
        expect(gameboard1.receiveAttack(0,9)).toBe(Messages.MISS);
        expect(gameboard1.receiveAttack(9,0)).toBe(Messages.MISS);
        expect(gameboard1.receiveAttack(5,0)).toBe(Messages.MISS);
        expect(gameboard1.receiveAttack(0,5)).toBe(Messages.MISS);
        expect(gameboard1.receiveAttack(10,10)).toBe(Messages.OUTOFBOUNDS);
        expect(gameboard1.receiveAttack(10,5)).toBe(Messages.OUTOFBOUNDS);
        expect(gameboard1.receiveAttack(5,10)).toBe(Messages.OUTOFBOUNDS);
    });

    test("check that spaces can be targeted once and only once", () => {
        const gameboard2 = new Gameboard();
        gameboard2.placeShip(3, [3, 3], "horizontal")
        expect(gameboard2.receiveAttack(5,5)).toBe(Messages.MISS);
        expect(gameboard2.receiveAttack(5,5)).toBe(Messages.ALREADYTARGETED);
        expect(gameboard2.receiveAttack(3,3)).toBe(Messages.HIT);
        expect(gameboard2.receiveAttack(3,3)).toBe(Messages.ALREADYTARGETED);
    });

    test("check that ships can be hit and sunk", () => {
        const gameboard3 = new Gameboard();
        gameboard3.placeShip(3, [3, 3], "horizontal");
        expect(gameboard3.receiveAttack(3,3)).toBe(Messages.HIT);
        expect(gameboard3.receiveAttack(3,4)).toBe(Messages.HIT);
        expect(gameboard3.receiveAttack(3,5)).toBe(Messages.SUNK);
    });
});

describe("testAllShipsSunk", () => {
    test("test if all ships are sunk", () => {
        const gameboard1 = new Gameboard();
        expect(gameboard1.testAllShipsSunk()).toBe(false);
        gameboard1.placeShip(3, [3, 3], "horizontal");
        gameboard1.placeShip(3, [4, 3], "vertical");
        expect(gameboard1.testAllShipsSunk()).toBe(false);
        gameboard1.receiveAttack(3,3);
        gameboard1.receiveAttack(3,4);
        gameboard1.receiveAttack(3,5);
        expect(gameboard1.testAllShipsSunk()).toBe(false);
        gameboard1.receiveAttack(4,3);
        gameboard1.receiveAttack(5,3);
        gameboard1.receiveAttack(6,3);
        expect(gameboard1.testAllShipsSunk()).toBe(true);
    });
});