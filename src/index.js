// src/index.js

import "./styles.css";
import { ship, gameBoard, player } from "./classes.js";
import { setAll, p1, p2, p1Attempt, p2Attempt } from "./boards.js";

const startBtn = document.getElementById('start');
startBtn.addEventListener('click', () => {
    setAll();
});

const p1Display = document.getElementById('p1');
const p2Display = document.getElementById('p2');

p1Display.addEventListener('click', (event) => {
    p1Attempt(event);
});

p2Display.addEventListener('click', (event) => {
    p2Attempt(event);
});

// Need to add functionality for turn taking (as it is, one player can just click on the other's screen as many times as they want) or just make it so that the computer takes their turn as part of the p1 click event