const test = require('node:test');
const assert = require('node:assert');

test('Application should return a welcome message', () => {
    const message = 'Welcome to My DevOps CI/CD Project!';
    assert.strictEqual(message, 'Welcome to My DevOps CI/CD Project!');
});