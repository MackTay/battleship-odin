// src/index.js

import "./styles.css";
import { ship, gameBoard, player } from "./classes.js";
import { setAll, p1, p2 } from "./boards.js";

const startBtn = document.getElementById('start');
startBtn.addEventListener('click', () => {
    setAll();
});

const p1Display = document.getElementById('p1');
const p2Display = document.getElementById('p2');

p1Display.addEventListener('click', (event) => {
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
});

p2Display.addEventListener('click', (event) => {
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
});

// Need to add functionality for turn taking (as it is, one player can just click on the other's screen as many times as they want) or just make it so that the computer takes their turn as part of the p1 click event