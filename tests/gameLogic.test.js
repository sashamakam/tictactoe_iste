import test from 'node:test';
import assert from 'node:assert/strict';
import { getWinner, isBoardFull, pickBotMove } from '../src/lib/gameLogic.js';

test('both players can win on each row, column and diagonal', () => {
  for (const player of ['X', 'O']) {
    for (const digits of ['012', '345', '678', '036', '147', '258', '048', '246']) {
      const line = [...digits].map(Number);
      const board = Array(9).fill(null);
      for (const index of line) board[index] = player;
      assert.deepEqual(getWinner(board), { winner: player, line });
    }
  }
});

test('a draw has no winner and offers the bot no move', () => {
  const board = [...'XOXXOOOXX'];
  assert.equal(isBoardFull(board), true);
  assert.equal(getWinner(board), null);
  assert.equal(pickBotMove(board), null);
});

test('the bot takes the only legal square without mutating the board', () => {
  const board = Object.freeze(['X', 'O', 'X', 'X', null, 'O', 'O', 'X', 'X']);
  assert.equal(isBoardFull(board), false);
  assert.equal(getWinner(board), null);
  assert.equal(pickBotMove(board), 4);
});
