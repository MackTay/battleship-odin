// boards.jss - module with methods for creating boards in html and manipulating them

import { player, ship } from "./classes.js";

// Set 1 ship up on board of inputted size
function boardSetup(size, player) {
    if (player.board.getShips().length > 4) return;
    while (true) {
        try {
            player.board.addShip(size, Math.floor(Math.random * 2), [Math.floor(Math.random() * 10), Math.floor(Math.random() * 10)]);
            break;
        } catch (e) { /* optionally handle error */ }
    }
};

const p1Row1 = document.getElementById('p1Row1');
const p1Row2 = document.getElementById('p1Row2');
const p1Row3 = document.getElementById('p1Row3');
const p1Row4 = document.getElementById('p1Row4');
const p1Row5 = document.getElementById('p1Row5');
const p1Row6 = document.getElementById('p1Row6');
const p1Row7 = document.getElementById('p1Row7');
const p1Row8 = document.getElementById('p1Row8');
const p1Row9 = document.getElementById('p1Row9');
const p1Row10 = document.getElementById('p1Row10');

const p2Row1 = document.getElementById('p2Row1');
const p2Row2 = document.getElementById('p2Row2');
const p2Row3 = document.getElementById('p2Row3');
const p2Row4 = document.getElementById('p2Row4');
const p2Row5 = document.getElementById('p2Row5');
const p2Row6 = document.getElementById('p2Row6');
const p2Row7 = document.getElementById('p2Row7');
const p2Row8 = document.getElementById('p2Row8');
const p2Row9 = document.getElementById('p2Row9');
const p2Row10 = document.getElementById('p2Row10');

// initialize p1 and 2 boards with all ships placed
let p1 = player('human');
boardSetup(2, p1);
boardSetup(3, p1);
boardSetup(3, p1);
boardSetup(4, p1);
boardSetup(5, p1);

// Below function resets the p1 board, re-sets ships up in the factory, deletes the tiles via the DOM, and re-places them with the updated info.

function resetP1Ships() {
    p1 = player('human');
    boardSetup(2, p1);
    boardSetup(3, p1);
    boardSetup(3, p1);
    boardSetup(4, p1);
    boardSetup(5, p1);
    p1Board = p1.board.getBoard();

    p1Row1.replaceChildren();
    p1Row2.replaceChildren();
    p1Row3.replaceChildren();
    p1Row4.replaceChildren();
    p1Row5.replaceChildren();
    p1Row6.replaceChildren();
    p1Row7.replaceChildren();
    p1Row8.replaceChildren();
    p1Row9.replaceChildren();
    p1Row10.replaceChildren();

    revealP1();
};

function revealTiles(board, row, dispRow) {
    board[row].forEach((e, i) => {
        const tile = document.createElement('div');
        tile.className = 'tile';
        tile.dataset.place = `${row},${i}`;
        tile.dataset.id = e; // be careful as this stores the data as a string
        dispRow.appendChild(tile);
        if (e != 0) {
            tile.style.backgroundColor = "purple";
        }
    });
};

function revealP1() {
    revealTiles(p1Board, 0, p1Row1);
    revealTiles(p1Board, 1, p1Row2);
    revealTiles(p1Board, 2, p1Row3);
    revealTiles(p1Board, 3, p1Row4);
    revealTiles(p1Board, 4, p1Row5);
    revealTiles(p1Board, 5, p1Row6);
    revealTiles(p1Board, 6, p1Row7);
    revealTiles(p1Board, 7, p1Row8);
    revealTiles(p1Board, 8, p1Row9);
    revealTiles(p1Board, 9, p1Row10);
};

let p2 = player('computer');
boardSetup(2, p2);
boardSetup(3, p2);
boardSetup(3, p2);
boardSetup(4, p2);
boardSetup(5, p2);

function tileSetup(board, row, dispRow) {
    board[row].forEach((e, i) => {
        const tile = document.createElement('div');
        tile.className = 'tile';
        tile.dataset.place = `${row},${i}`;
        tile.dataset.id = e; // be careful as this stores the data as a string
        dispRow.appendChild(tile);
    });
};

let p1Board = p1.board.getBoard();
let p2Board = p2.board.getBoard();

function setAll() {
    tileSetup(p1Board, 0, p1Row1);
    tileSetup(p1Board, 1, p1Row2);
    tileSetup(p1Board, 2, p1Row3);
    tileSetup(p1Board, 3, p1Row4);
    tileSetup(p1Board, 4, p1Row5);
    tileSetup(p1Board, 5, p1Row6);
    tileSetup(p1Board, 6, p1Row7);
    tileSetup(p1Board, 7, p1Row8);
    tileSetup(p1Board, 8, p1Row9);
    tileSetup(p1Board, 9, p1Row10);

    tileSetup(p2Board, 0, p2Row1);
    tileSetup(p2Board, 1, p2Row2);
    tileSetup(p2Board, 2, p2Row3);
    tileSetup(p2Board, 3, p2Row4);
    tileSetup(p2Board, 4, p2Row5);
    tileSetup(p2Board, 5, p2Row6);
    tileSetup(p2Board, 6, p2Row7);
    tileSetup(p2Board, 7, p2Row8);
    tileSetup(p2Board, 8, p2Row9);
    tileSetup(p2Board, 9, p2Row10);
};

function p1Attempt(event) {
    const place = event.target.dataset.place.split(',').map(Number);
    p2.board.receiveAttack(place);
    if (p2.board.getBoard()[place[0]][place[1]] === 1) { // if attempt missed
        event.target.style.backgroundColor = "yellow";
    } else {                                             // if attempt hit
        event.target.style.backgroundColor = "red";
        if (p2.board.endCheck()) {
        alert(`Game over! P2's ships have all been sunk and P1 is the winner!`)
    }
    }
};

function p2Attempt(event) {
    const place = event.target.dataset.place.split(',').map(Number);
    p1.board.receiveAttack(place);
    if (p1.board.getBoard()[place[0]][place[1]] === 1) { // if attempt missed
        event.target.style.backgroundColor = "yellow";
    } else {
        event.target.style.backgroundColor = "red";
        if (p1.board.endCheck()) {
        alert(`Game over! P1's ships have all been sunk and P2 is the winner!`)
    }
    }
};

function compAttack() {
    let place;
    while (true) {
        try {
            place = [Math.floor(Math.random() * 10), Math.floor(Math.random() * 10)];
            p1.board.receiveAttack(place);
            break;
        } catch (e) { /* optionally handle error */ }
    }
    return place;
};

function compPaint(place) {
    if (p1.board.getBoard()[place[0]][place[1]] === 1) { // if attempt missed
        // const row = document.querySelector(`#p1 :nth-child(${place[0] + 2})`);
        // const tile = row.querySelector(`:nth-child(${place[1] + 1})`);
        const tile = document.querySelector(`[data-place='${place[0]},${place[1]}']`);
        tile.style.backgroundColor = "yellow";
        console.log('yellow');
    } else {
        // const row = document.querySelector(`#p1 :nth-child(${place[0] + 2})`);
        // const tile = row.querySelector(`:nth-child(${place[1] + 1})`);
        const tile = document.querySelector(`[data-place='${place[0]},${place[1]}']`);
        tile.style.backgroundColor = "red";
        console.log('red');
        if (p1.board.endCheck()) {
        alert(`Game over! P1's ships have all been sunk and P2 is the winner!`)
    }
    }
}

function compTurn() {
    const place = compAttack();
    compPaint(place);
};

export { boardSetup, tileSetup, setAll, p1, p2, p1Attempt, p2Attempt, compTurn, resetP1Ships, revealP1 };