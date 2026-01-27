// boards.test.js

import { boardSetup, compAttempt } from './boards.js';
import { player } from './classes.js';

test('boardSetup adds ships to board`s ship list', () => {
    const p1 = player('human');
    boardSetup(2,p1);

    expect(p1.board.getShips().length).toBe(1);
});

test('boardSetup adds no more than 5 ships', () => {
    const p1 = player('human');
    boardSetup(2,p1);
    boardSetup(3,p1);
    boardSetup(3,p1);
    boardSetup(4,p1);
    boardSetup(5,p1);
    boardSetup(5,p1);

    expect(p1.board.getShips().length).toBe(5);
});