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

p1Display.addEventListener('click', (event) => {
    p1Attempt(event);
});

p2Display.addEventListener('click', (event) => {
    p2Attempt(event);
});

// need to add computer functionality