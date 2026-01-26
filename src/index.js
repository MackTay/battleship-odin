// src/index.js

import "./styles.css";
import { ship, gameBoard, player } from "./classes.js";
import { setAll, p1, p2, p1Attempt, p2Attempt } from "./boards.js";

const startBtn = document.getElementById('start');
startBtn.addEventListener('click', () => {
    setAll();
    alert("Player 1, START")
});

const p1Display = document.getElementById('p1');
const p2Display = document.getElementById('p2');

let turnTracker = 0;

p1Display.addEventListener('click', (event) => {
    if (turnTracker != 1) return;
    p1Attempt(event);
    turnTracker -= 1;
});

p2Display.addEventListener('click', (event) => {
    if (turnTracker != 0) return;
    p2Attempt(event);
    turnTracker += 1;
});

// need to add computer functionality