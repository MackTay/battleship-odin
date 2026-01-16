//classes.js

//factory for creating ships that will be used on board
function ship(length) {
    let hits = 0;
    const getHits = () => hits;
    const hit = () => { hits++; };

    let align = 'horizontal';
    const getAlign = () => align;
    const changeAlign = () => { if (align === 'horizontal') {
        align = 'vertical';
    } else align = 'horizontal'; };

    let sunk = false;
    const getSunk = () => sunk;
    const isSunk = () => { if (hits >= length) sunk = true; };

    return { length, getHits, hit, getSunk, isSunk, getAlign, changeAlign };
};

// Create a 10x10 gameboard with 0s for unknown spaces, 1s for ship, and 2s for misses, 3s for hits
function gameBoard() {
    const board = [
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0]
    ];
    const getBoard = () => board;

    // expecting a ship factory and 2-index array which will serve as starting point placement, going left-to-right
    const addShip = (ship, place) => {
        for (let i = place[1]; i < place[1] + ship.length; i++) {
            board[place[0]][i] = 1;            
        }
    }
    
    return { getBoard, addShip };
};

export { ship, gameBoard };