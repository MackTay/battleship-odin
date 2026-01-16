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

// Create a 10x10 gameboard with 0s for unknown spaces, variable for ship, and 1s for misses, 2s for hits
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
        if (ship.getAlign() === 'horizontal') {
            for (let i = place[1]; i < place[1] + ship.length; i++) {
                if (board[place[0]][i] != 0) {
                    throw new Error("Cannot place here!");
                }       
            }
        } else {
            for (let i = place[0]; i < place[0] + ship.length; i++) {
                if (board[i][place[1]] != 0) {
                    throw new Error("Cannot place here!");
                }          
            }
        }
        if (ship.getAlign() === 'horizontal') {
            for (let i = place[1]; i < place[1] + ship.length; i++) {
            board[place[0]][i] = ship;            
            }
        } else {
            for (let i = place[0]; i < place[0] + ship.length; i++) {
            board[i][place[1]] = ship;            
            }
        }
    };

    const receiveAttack = (place) => {
        
    };
    
    return { getBoard, addShip, receiveAttack };
};

export { ship, gameBoard };