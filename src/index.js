// src/index.js

import "./styles.css";
import { ship, gameBoard, player } from "./classes.js";
import { setP2, p1, p2, p1Attempt, p2Attempt, compTurn, resetP1Ships, revealP1 } from "./boards.js";

let gameStart = false;

resetP1Ships();
setP2();

const shipsBtn = document.getElementById('placement');
shipsBtn.addEventListener('click', () => {
    if (!gameStart) resetP1Ships();
});

const startBtn = document.getElementById('start');
startBtn.addEventListener('click', () => {
    if (!gameStart) {
        gameStart = true;
        alert("Player 1, START");
    }
});

const p1Display = document.getElementById('p1');
const p2Display = document.getElementById('p2');

let turnTracker = 0;

p1Display.addEventListener('click', (e) => {
    // if (turnTracker != 1) return;
    try {
        p1Attempt(e);
    } catch (e) {
        return;
    }
    // turnTracker -= 1;
});

p2Display.addEventListener('click', (e) => {
    // if (turnTracker != 0) return;
    try {
        p2Attempt(e);
    } catch (e) {
        return;
    }
    setTimeout(() => compTurn(), 1000);
    // turnTracker += 1;
});

// need to add computer functionality