//classes.test.js

import { ship, gameBoard } from "./classes.js";

//ship factory tests

// test('ship(3) has length property of 3', () => {
//     const ship = ship(3);

//     expect(ship.length).toBe(3);
// });

// test('executing addHit twice brings hits to 2', () => {
//     const ship = ship(3);
//     ship.hit();
//     ship.hit();

//     expect(ship.getHits()).toBe(2);
// });

// test('3-length ship is sunk after 3 hits', () => {
//     const ship = ship(3);
//     ship.hit();
//     ship.isSunk();
//     ship.hit();
//     ship.isSunk();
//     ship.hit();
//     ship.isSunk();

//     expect(ship.getSunk()).toBe(true);
// });

// test('3-length ship is not sunk after 2 hits', () => {
//     const ship = ship(3);
//     ship.hit();
//     ship.isSunk();
//     ship.hit();
//     ship.isSunk();

//     expect(ship.getSunk()).not.toBe(true);
// });

// Gameboard tests

test('gameBoard accepts and places 3-length ship appropriately', () => {
    const ship = ship(3);
    const game = gameBoard();
    game.addShip(ship, [1,2]);

    expect(game.getBoard()).toEqual(
        [
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,1,1,1,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0]
    ]
    );
});

test('gameBoard accepts and places 2-length ship appropriately', () => {
    const ship = ship(2);
    const game = gameBoard();
    game.addShip(ship, [5,3]);

    expect(game.getBoard()).toEqual(
        [
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,1,1,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0]
    ]
    );
});

test('can place ships vertically', () => {
    const ship = ship(3);
    const game = gameBoard();
    game.addShip(ship, [5,3]);

    expect(game.getBoard()).toEqual(
        [
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,1,0,0,0,0,0,0],
        [0,0,0,1,0,0,0,0,0,0],
        [0,0,0,1,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0]
    ]
    );
});