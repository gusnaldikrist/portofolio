import test from "node:test";
import assert from "node:assert/strict";
import { getNeighborIndices, wrapIndex } from "../src/components/coverflowUtils.ts";

test("wrapIndex wraps forward and backward across 5 projects", () => {
  assert.equal(wrapIndex(0, 5), 0);
  assert.equal(wrapIndex(5, 5), 0);
  assert.equal(wrapIndex(-1, 5), 4);
  assert.equal(wrapIndex(6, 5), 1);
});

test("getNeighborIndices returns correct left and right peeking indices", () => {
  assert.deepEqual(getNeighborIndices(0, 5), { prevIndex: 4, nextIndex: 1 });
  assert.deepEqual(getNeighborIndices(2, 5), { prevIndex: 1, nextIndex: 3 });
  assert.deepEqual(getNeighborIndices(4, 5), { prevIndex: 3, nextIndex: 0 });
});
