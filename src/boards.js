// boards.jss - module with methods for creating boards in html and manipulating them

import { player, ship } from "./classes.js";

// const tile = document.createElement('div');
// tile.classList.add('tile');

// const p1Board = document.getElementById('p1');
// const p2Board = document.getElementById('p2');

// const p1 = player('human');
// const p2 = player('computer');

// Set ships up on board of lengths 2,3,3,4, and 5
function shipSetup(player) {
    while (true) {
        try {
            player.board.addShip(2,Math.floor(Math.random * 2),[Math.floor(Math.random() * 10),Math.floor(Math.random() * 10)]);
            break;
        } catch (e) {
            // optionally handle/log
        }
    }
    while (true) {
        try {
            player.board.addShip(3,Math.floor(Math.random * 2),[Math.floor(Math.random() * 10),Math.floor(Math.random() * 10)]);
            break;
        } catch (e) {
            // optionally handle/log
        }
    }
    while (true) {
        try {
            player.board.addShip(3,Math.floor(Math.random * 2),[Math.floor(Math.random() * 10),Math.floor(Math.random() * 10)]);
            break;
        } catch (e) {
            // optionally handle/log
        }
    }
    while (true) {
        try {
            player.board.addShip(4,Math.floor(Math.random * 2),[Math.floor(Math.random() * 10),Math.floor(Math.random() * 10)]);
            break;
        } catch (e) {
            // optionally handle/log
        }
    }
    while (true) {
        try {
            player.board.addShip(5,Math.floor(Math.random * 2),[Math.floor(Math.random() * 10),Math.floor(Math.random() * 10)]);
            break;
        } catch (e) {
            // optionally handle/log
        }
    }
};


// const p1BoardInfo = p1.board.getBoard();
// const p2BoardInfo = p2.board.getBoard();

export { shipSetup };