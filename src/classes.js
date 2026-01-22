//classes.js

//factory for creating ships that will be used on board
function ship(length) {
    let hits = 0;
    const getHits = () => hits;
    const hit = () => { hits++; };

    let sunk = false;
    const getSunk = () => sunk;
    const isSunk = () => { if (hits >= length) sunk = true; };

    return { length, getHits, hit, getSunk, isSunk };
};

// Create a 10x10 gameboard with 0s for unknown spaces, variable for ship, and 1s for misses, 2s for hits
function gameBoard() {
    const board = [
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    ];
    const getBoard = () => board;

    const shipList = [];
    const getShips = () => shipList;

    // expecting length, alignment, and 2-index array for starting tile placement
    // 0 for horizontal, 1 for vertical
    // create ship with factory and use alignment to determine whether to place vertical or horizontal from start tile
    const addShip = (length, alignment, place) => {
        const newShip = ship(length);

        // Throw if attempting to place in occupied tile
        if (alignment === 0) {
            for (let i = place[1]; i < place[1] + newShip.length; i++) {
                if (board[place[0]][i] != 0) {
                    throw new Error("Cannot place here!");
                }       
            }
        } else {
            for (let i = place[0]; i < place[0] + newShip.length; i++) {
                if (board[i][place[1]] != 0) {
                    throw new Error("Cannot place here!");
                }          
            }
        }

        // If everything is okay, place according to alignment, starting position, and length
        if (alignment === 0) {
            for (let i = place[1]; i < place[1] + newShip.length; i++) {
            board[place[0]][i] = newShip;            
            }
        } else {
            for (let i = place[0]; i < place[0] + newShip.length; i++) {
            board[i][place[1]] = newShip;            
            }
        }

        shipList.push(newShip);
    };

    const receiveAttack = (place) => {
            // check if tile is open and register miss if so
        if (board[place[0]][place[1]] === 0) {
            board[place[0]][place[1]] = 1;
        } else if (
            // check if it's an object and register hit if so
            board[place[0]][place[1]] != 0 && // not an open tile
            board[place[0]][place[1]] != 1 && // not a registered miss
            board[place[0]][place[1]] != 2    // not a registered hit
        ) {

            board[place[0]][place[1]].hit();
            board[place[0]][place[1]].isSunk();
            board[place[0]][place[1]] = 2;
        } else throw new Error("Try another tile!");
        
    };

    const endCheck = () => {
        let end = true;
        for (let i = 0; i < shipList.length; i++) {
            if (!shipList[i].getSunk()) end = false;
        }
        return end;
    };
    
    return { getBoard, addShip, receiveAttack, getShips, endCheck };
};

// CREATE PLAYER FACTORY NEXT - BUT FIRST, WRITE TESTS!!

function player(type) {
    const board = gameBoard();

    return { type, board };
};

export { ship, gameBoard, player };