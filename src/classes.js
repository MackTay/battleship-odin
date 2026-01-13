//classes.js

//factory for creating ships that will be used on board
function createShip(length) {
    let hits = 0;
    const addHit = () => { hits++ };

    let sunk = false;
    const isSunk = () => { if (hits >= length) sunk = true; };

    return { length, hits, sunk };
};

export * as classes from "classes";