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

test('gameBoard accepts and places 3-length ship appropriately', () => {
    const game = gameBoard();
    game.addShip(3, 'horizontal', [1,2]);

    expect(game.getBoard()[1][2]).toMatchObject({
        length: 3
    });
    expect(game.getBoard()[1][3]).toMatchObject({
        length: 3
    });
    expect(game.getBoard()[1][4]).toMatchObject({
        length: 3
    });
    expect(game.getBoard()[1][5]).toBe(0);
});

test('gameBoard accepts and places 2-length ship appropriately', () => {
    const game = gameBoard();
    game.addShip(2, 'horizontal', [5,3]);

    expect(game.getBoard()[5][3]).toMatchObject({
        length: 2
    });
    expect(game.getBoard()[5][4]).toMatchObject({
        length: 2
    });
    expect(game.getBoard()[5][5]).toBe(0);
});

test('can place ships vertically', () => {
    const game = gameBoard();
    game.addShip(3, 'vertical', [5,3]);

    expect(game.getBoard()[5][3]).toMatchObject({
        length: 3
    });
    expect(game.getBoard()[6][3]).toMatchObject({
        length: 3
    });
    expect(game.getBoard()[7][3]).toMatchObject({
        length: 3
    });
    expect(game.getBoard()[8][3]).toBe(0);
});

test('board does not allow ships to overlap', () => {
    const game = gameBoard();
    game.addShip(3, 'horizontal', [5,3]);

    expect(() => game.addShip(3, 'horizontal', [5,3])).toThrow();
});

test('board does not add ship if ANY target spot is full', () => {
    const game = gameBoard();
    game.addShip(3, 'horizontal', [2,4]);

    expect(() => { game.addShip(3, 'horizontal', [2,2]); }).toThrow();
    expect(game.getBoard()[2][4]).toMatchObject({
        length: 3
    });
    expect(game.getBoard()[2][5]).toMatchObject({
        length: 3
    });
    expect(game.getBoard()[2][6]).toMatchObject({
        length: 3
    });
});

// receiveAttack tests

// test('receiveAttack registers missed attacks as 1', () => {
//     const newShip = ship(2);
//     const newShip2 = ship(3);
//     const game = gameBoard();
//     game.addShip(newShip, [2,3]);
//     game.addShip(newShip2, [3,4]);

//     game.receiveAttack([1,1]);
//     game.receiveAttack([7,7]);

//     expect(game.getBoard()).toEqual(
//         [
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,1,0,0,0,0,0,0,0,0],
//         [0,0,0,newShip,newShip,0,0,0,0,0],
//         [0,0,0,0,newShip2,newShip2,newShip2,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,1,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0]
//     ]
//     );
// });

// test('receiveAttack registers hits as 2 and sends hit to appropriate ship', () => {
//     const newShip = ship(2);
//     const newShip2 = ship(3);
//     const game = gameBoard();
//     game.addShip(newShip, [2,3]);
//     game.addShip(newShip2, [3,4]);

//     game.receiveAttack([2,3]);

//     expect(game.getBoard()).toEqual(
//         [
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,2,newShip,0,0,0,0,0],
//         [0,0,0,0,newShip2,newShip2,newShip2,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0],
//         [0,0,0,0,0,0,0,0,0,0]
//     ]
//     );

//     expect(newShip.getHits()).toBe(1);
// });

// test('throw error when attempting hit on missed, hit, or non-existing tile', () => {
//     const newShip = ship(2);
//     const game = gameBoard();
//     game.addShip(newShip, [2,3]);
//     game.receiveAttack([2,3]);
//     game.receiveAttack([2,2]);

//     expect(() => { game.receiveAttack([2,3]); }).toThrow();
//     expect(() => { game.receiveAttack([2,2]); }).toThrow();
//     expect(() => { game.receiveAttack([10,2]); }).toThrow();
// });

