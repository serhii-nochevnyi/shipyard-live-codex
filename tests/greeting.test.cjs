'use strict';

const assert = require('assert');
const { greet } = require('../src/greeting.cjs');

assert.strictEqual(greet('Ada'), 'Hello, Ada!');
assert.strictEqual(greet('Ada', {}), 'Hello, Ada!');
assert.strictEqual(greet('Ada', { style: 'casual' }), 'Hello, Ada!');
assert.strictEqual(greet('Ada', { style: 'formal' }), 'Good day, Ada.');
assert.strictEqual(greet('Ada', null), 'Hello, Ada!');
assert.strictEqual(greet('Ada', { style: 'unknown' }), 'Hello, Ada!');
assert.strictEqual(greet.length, 1);
assert.strictEqual(greet(' aDa ', { style: 'casual' }), 'Hello,  aDa !');
assert.strictEqual(greet(' aDa ', { style: 'formal' }), 'Good day,  aDa .');
console.log('greeting: ok');
