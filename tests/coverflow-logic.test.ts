import test from "node:test";
import assert from "node:assert/strict";
import {
  getContinuousCircularOffset,
  getNeighborIndices,
  getSignedCircularOffset,
  wrapIndex,
} from "../src/components/coverflowUtils.ts";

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

test("getSignedCircularOffset returns shortest signed distance in 5-item ring", () => {
  assert.equal(getSignedCircularOffset(0, 0, 5), 0);
  assert.equal(getSignedCircularOffset(1, 0, 5), 1);
  assert.equal(getSignedCircularOffset(4, 0, 5), -1);
  assert.equal(getSignedCircularOffset(3, 0, 5), -2);
  assert.equal(getSignedCircularOffset(0, 4, 5), 1);
});

test("getContinuousCircularOffset interpolates smoothly across ring boundary", () => {
  assert.equal(getContinuousCircularOffset(0, 4.5, 5), 0.5);
  assert.equal(getContinuousCircularOffset(4, 4.5, 5), -0.5);
  assert.equal(getContinuousCircularOffset(0, 5, 5), 0);
});
