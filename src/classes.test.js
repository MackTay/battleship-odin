//classes.test.js

import { ship, gameBoard } from "./classes.js";

//ship factory tests

// test('ship(3) has length property of 3', () => {
//     const newShip = ship(3);

//     expect(newShip.length).toBe(3);
// });

// test('executing addHit twice brings hits to 2', () => {
//     const newShip = ship(3);
//     newShip.hit();
//     newShip.hit();

//     expect(newShip.getHits()).toBe(2);
// });

// test('3-length ship is sunk after 3 hits', () => {
//     const newShip = ship(3);
//     newShip.hit();
//     newShip.isSunk();
//     newShip.hit();
//     newShip.isSunk();
//     newShip.hit();
//     newShip.isSunk();

//     expect(newShip.getSunk()).toBe(true);
// });

// test('3-length ship is not sunk after 2 hits', () => {
//     const newShip = ship(3);
//     newShip.hit();
//     newShip.isSunk();
//     newShip.hit();
//     newShip.isSunk();

//     expect(newShip.getSunk()).not.toBe(true);
// });

// Gameboard tests

// test('gameBoard accepts and places 3-length ship appropriately', () => {
//     const newShip = ship(3);
//     const game = gameBoard();
//     game.addShip(newShip, [1,2]);

//     expect(game.getBoard()).toEqual(
//         [
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,newShip,newShip,newShip,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0]
//     ]
//     );
// });

// test('gameBoard accepts and places 2-length ship appropriately', () => {
//     const newShip = ship(2);
//     const game = gameBoard();
//     game.addShip(newShip, [5,3]);

//     expect(game.getBoard()).toEqual(
//         [
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,newShip,newShip,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0]
//     ]
//     );
// });

// test('can place ships vertically', () => {
//     const newShip = ship(3);
//     newShip.changeAlign();
//     const game = gameBoard();
//     game.addShip(newShip, [5,3]);

//     expect(game.getBoard()).toEqual(
//         [
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,newShip,0,0,0,0,0,0],
//         [0,0,0,newShip,0,0,0,0,0,0],
//         [0,0,0,newShip,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0]
//     ]
//     );
// });

// test('board does not allow ships to overlap', () => {
//     const newShip = ship(3);
//     const game = gameBoard();
//     game.addShip(newShip, [5,3]);
//     const newShip2 = ship(3);

//     expect(() => game.addShip(newShip, [5,3])).toThrow();
// });

// test('board does not add ship if ANY target spot is full', () => {
//     const newShip = ship(3);
//     const game = gameBoard();
//     game.addShip(newShip, [2,4]);
//     const newShip2 = ship(3);

//     expect(() => { game.addShip(newShip2, [2,2]); }).toThrow();
//     expect(game.getBoard()).toEqual(
//         [
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,newShip,newShip,newShip,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0]
//     ]
//     );
// });

// receiveAttack tests
