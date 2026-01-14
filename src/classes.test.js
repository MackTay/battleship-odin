//classes.test.js

import { createShip } from "./classes.js";

//ship factory tests
test('createShip(3) has length property of 3', () => {
    const ship = createShip(3);

    expect(ship.length).toBe(3);
});

test('executing addHit twice brings hits to 2', () => {
    const ship = createShip(3);
    ship.hit();
    ship.hit();

    expect(ship.getHits()).toBe(2);
});

test('3-length ship is sunk after 3 hits', () => {
    const ship = createShip(3);
    ship.hit();
    ship.isSunk();
    ship.hit();
    ship.isSunk();
    ship.hit();
    ship.isSunk();

    expect(ship.getSunk()).toBe(true);
});

test('3-length ship is not sunk after 2 hits', () => {
    const ship = createShip(3);
    ship.hit();
    ship.isSunk();
    ship.hit();
    ship.isSunk();

    expect(ship.getSunk()).not.toBe(true);
});