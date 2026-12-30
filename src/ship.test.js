import { Ship } from "./ship.js";

describe("isSunk", () => {
    test("check if ship1 is sunk after 1 hit", () => {
        const ship1 = new Ship();
        ship1.hit();
        expect(ship1.isSunk()).toBe(false);
    });

     test("check if ship2 is sunk after 2 hits", () => {
        const ship2 = new Ship();
        ship2.hit();
        ship2.hit();
        expect(ship2.isSunk()).toBe(true);
    });

     test("ship3 doesn't use default length and shouldn't sink after 2 hits", () => {
        const ship3 = new Ship(3);
        ship3.hit();
        ship3.hit();
        expect(ship3.isSunk()).toBe(false);
    });

    test("ship4 doesn't use default length and should sink after 3 hits", () => {
        const ship4 = new Ship(3);
        ship4.hit();
        ship4.hit();
        ship4.hit();
        expect(ship4.isSunk()).toBe(true);
    });
});