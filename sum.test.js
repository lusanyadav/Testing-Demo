import {describe, test } from "node:test"
import { sum } from "./sum.js";
import assert from "node:assert";


describe("Sum a + b", () => {
    test("addition of two positive number", () => {
        const expected = 5;
        const actual = sum(2, 3);

        assert.strictEqual(actual, expected);
    })
    test("addition of two negative number", () => {
        const expected = -5;
        const actual = sum(-2, -3);

        assert.strictEqual(actual, expected);
    })
})