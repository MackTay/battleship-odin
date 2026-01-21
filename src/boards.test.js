// boards.test.js

import { shipSetup } from './boards.js';
import { player } from './classes.js';

test('shipSetup adds 5 ships to board`s ship list', () => {
    const p1 = player('human');
    shipSetup(p1);

    expect(p1.board.getShips().length).toBe(5);
});