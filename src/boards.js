// boards.jss - module with methods for creating boards in html and manipulating them

import { player, ship } from "./classes.js";

const tile = document.createElement('div');
tile.classList.add('tile');

const p1Board = document.getElementById('p1');
const p2Board = document.getElementById('p2');

const p1 = player('human');
const p2 = player('computer');

// Set 1 ship up on board of inputted size
function boardSetup(size, player) {
    if (player.board.getShips().length > 4) return;
    while (true) {
        try {
            player.board.addShip(size,Math.floor(Math.random * 2),[Math.floor(Math.random() * 10),Math.floor(Math.random() * 10)]);
            break;
        } catch (e) { /* optionally handle error */ }
    }
};


const p1BoardInfo = p1.board.getBoard();
const p2BoardInfo = p2.board.getBoard();

export { boardSetup };