//classes.test.js

import { ship, gameBoard, player } from "./classes.js";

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
//     const game = gameBoard();
//     game.addShip(3, 'horizontal', [1,2]);

//     expect(game.getBoard()[1][2]).toMatchObject({
//         length: 3
//     });
//     expect(game.getBoard()[1][3]).toMatchObject({
//         length: 3
//     });
//     expect(game.getBoard()[1][4]).toMatchObject({
//         length: 3
//     });
//     expect(game.getBoard()[1][5]).toBe(0);
// });

// test('gameBoard accepts and places 2-length ship appropriately', () => {
//     const game = gameBoard();
//     game.addShip(2, 'horizontal', [5,3]);

//     expect(game.getBoard()[5][3]).toMatchObject({
//         length: 2
//     });
//     expect(game.getBoard()[5][4]).toMatchObject({
//         length: 2
//     });
//     expect(game.getBoard()[5][5]).toBe(0);
// });

// test('can place ships vertically', () => {
//     const game = gameBoard();
//     game.addShip(3, 'vertical', [5,3]);

//     expect(game.getBoard()[5][3]).toMatchObject({
//         length: 3
//     });
//     expect(game.getBoard()[6][3]).toMatchObject({
//         length: 3
//     });
//     expect(game.getBoard()[7][3]).toMatchObject({
//         length: 3
//     });
//     expect(game.getBoard()[8][3]).toBe(0);
// });

// test('board does not allow ships to overlap', () => {
//     const game = gameBoard();
//     game.addShip(3, 'horizontal', [5,3]);

//     expect(() => game.addShip(3, 'horizontal', [5,3])).toThrow();
// });

// test('board does not add ship if ANY target spot is full', () => {
//     const game = gameBoard();
//     game.addShip(3, 'horizontal', [2,4]);

//     expect(() => { game.addShip(3, 'horizontal', [2,2]); }).toThrow();
//     expect(game.getBoard()[2][4]).toMatchObject({
//         length: 3
//     });
//     expect(game.getBoard()[2][5]).toMatchObject({
//         length: 3
//     });
//     expect(game.getBoard()[2][6]).toMatchObject({
//         length: 3
//     });
// });

// test('Gameboard tracks ships, returning an array of the correct number of ships', () => {
//     const game = gameBoard();
//     game.addShip(2, 'horizontal', [0,0]);
//     game.addShip(3, 'vertical', [1,0]);
//     game.addShip(3, 'horizontal', [3,4]);
//     game.addShip(4, 'horizontal', [4,4]);
//     game.addShip(5, 'vertical', [3,9]);

//     expect(game.getShips()).toHaveLength(5);
// });

// test('Gameboards ships array contains references to correct ships', () => {
//     const game = gameBoard();
//     game.addShip(2, 'horizontal', [0,0]);
//     game.addShip(3, 'vertical', [1,0]);
//     game.addShip(3, 'horizontal', [3,4]);
//     game.addShip(4, 'horizontal', [4,4]);
//     game.addShip(5, 'vertical', [3,9]);

//     expect(game.getShips()[0]).toMatchObject({
//         length: 2
//     });
//     expect(game.getShips()[1]).toMatchObject({
//         length: 3
//     });
//     expect(game.getShips()[2]).toMatchObject({
//         length: 3
//     });
//     expect(game.getShips()[3]).toMatchObject({
//         length: 4
//     });
//     expect(game.getShips()[4]).toMatchObject({
//         length: 5
//     });
// });

// // receiveAttack tests

// test('receiveAttack registers missed attacks as 1', () => {
//     const game = gameBoard();

//     game.receiveAttack([1,1]);
//     game.receiveAttack([7,7]);

//     expect(game.getBoard()[1][1]).toBe(1);
//     expect(game.getBoard()[7][7]).toBe(1);
//     expect(game.getBoard()[1][2]).toBe(0);
// });

// test('receiveAttack registers hits as 2 and sends hit to appropriate ship', () => {
//     const game = gameBoard();
//     game.addShip(2, 'horizontal', [2,3]);
//     game.receiveAttack([2,3]);

//     expect(game.getBoard()[2][3]).toBe(2);
//     expect(game.getBoard()[2][4]).toMatchObject({
//         length: 2
//     });
//     expect(game.getBoard()[2][5]).toBe(0);
//     expect(game.getBoard()[2][4].getHits()).toBe(1);
// });

// test('throw error when attempting hit on missed, hit, or non-existing tile', () => {
//     const game = gameBoard();
//     game.addShip(2, 'horizontal', [2,3]);
//     game.receiveAttack([2,3]);
//     game.receiveAttack([2,2]);

//     expect(() => { game.receiveAttack([2,3]); }).toThrow();
//     expect(() => { game.receiveAttack([2,2]); }).toThrow();
//     expect(() => { game.receiveAttack([10,2]); }).toThrow();
// });

// endCheck function test

// test('endCheck returns true if all ships in array are sunk', () => {
//     const game = gameBoard();
//     game.addShip(2, 'horizontal', [0,0]);
//     game.addShip(3, 'horizontal', [1,0]);
//     game.addShip(3, 'horizontal', [2,0]);
//     game.addShip(4, 'horizontal', [3,0]);
//     game.addShip(5, 'horizontal', [4,0]);
//     game.receiveAttack([0,0]);
//     game.receiveAttack([0,1]);
//     game.receiveAttack([1,0]);
//     game.receiveAttack([1,1]);
//     game.receiveAttack([1,2]);
//     game.receiveAttack([2,0]);
//     game.receiveAttack([2,1]);
//     game.receiveAttack([2,2]);
//     game.receiveAttack([3,0]);
//     game.receiveAttack([3,1]);
//     game.receiveAttack([3,2]);
//     game.receiveAttack([3,3]);
//     game.receiveAttack([4,0]);
//     game.receiveAttack([4,1]);
//     game.receiveAttack([4,2]);
//     game.receiveAttack([4,3]);
//     game.receiveAttack([4,4]);

//     expect(game.endCheck()).toBe(true);
// });

// test('endCheck returns false if any ships in array are not sunk', () => {
//     const game = gameBoard();
//     game.addShip(2, 'horizontal', [0,0]);
//     game.addShip(3, 'horizontal', [1,0]);
//     game.addShip(3, 'horizontal', [2,0]);
//     game.addShip(4, 'horizontal', [3,0]);
//     game.addShip(5, 'horizontal', [4,0]);
//     game.receiveAttack([0,0]);
//     game.receiveAttack([0,1]);
//     game.receiveAttack([1,0]);
//     game.receiveAttack([1,1]);
//     game.receiveAttack([1,2]);
//     game.receiveAttack([2,0]);
//     game.receiveAttack([2,1]);
//     game.receiveAttack([2,2]);
//     game.receiveAttack([3,1]);
//     game.receiveAttack([3,2]);
//     game.receiveAttack([3,3]);
//     game.receiveAttack([4,0]);
//     game.receiveAttack([4,1]);
//     game.receiveAttack([4,2]);
//     game.receiveAttack([4,3]);
//     game.receiveAttack([4,4]);

//     expect(game.endCheck()).toBe(false);
// });

// player factory checks

test('player factory returns object with type equal to either human or computer', () => {
    const p1 = player('human');
    const p2 = player('computer');

    expect(p1).toMatchObject({
        type: 'human'
    });
    expect(p2).toMatchObject({
        type: 'computer'
    });
});

// { getBoard, addShip, receiveAttack, getShips, endCheck }

test('player objects contain gameBoard objects', () => {
    const p1 = player('human');

    expect(p1.board).toHaveProperty('getBoard');
    expect(p1.board).toHaveProperty('addShip');
    expect(p1.board).toHaveProperty('receiveAttack');
    expect(p1.board).toHaveProperty('getShips');
    expect(p1.board).toHaveProperty('endCheck');
});