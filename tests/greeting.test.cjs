'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { greet } = require('../src/greeting.cjs');

test('defaults to the casual greeting', () => {
  assert.strictEqual(greet('Ada'), 'Hello, Ada!');
  assert.strictEqual(greet('Ada', {}), 'Hello, Ada!');
});

test('returns the casual greeting for the casual style', () => {
  assert.strictEqual(greet('Ada', { style: 'casual' }), 'Hello, Ada!');
});

test('returns the formal greeting for the formal style', () => {
  assert.strictEqual(greet('Ada', { style: 'formal' }), 'Good day, Ada.');
});
