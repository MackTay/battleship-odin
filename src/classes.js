//classes.js

//factory for creating ships that will be used on board
function createShip(length) {
    let hits = 0;
    const getHits = () => hits;
    const hit = () => { hits++; };

    let sunk = false;
    const getSunk = () => sunk;
    const isSunk = () => { if (hits >= length) sunk = true; };

    return { length, hits, sunk, getHits, hit, getSunk, isSunk };
};

function gameBoard() {

};

export { createShip };