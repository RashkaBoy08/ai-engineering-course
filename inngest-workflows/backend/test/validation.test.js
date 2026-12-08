import assert from "node:assert/strict";
import test from "node:test";
import {
  HttpError,
  requireText,
  validateDecision,
  validateDelayMinutes,
  validateEmails,
  validateOptionalBoolean,
} from "../src/validation.js";

test("requireText trims valid input and rejects blank text", () => {
  assert.equal(requireText("  api  ", "Source"), "api");
  assert.throws(() => requireText("  ", "Source"), HttpError);
});

test("validateEmails accepts a small valid list and rejects invalid addresses", () => {
  assert.deepEqual(validateEmails(["alice@example.com"]), ["alice@example.com"]);
  assert.throws(() => validateEmails(["not-an-email"]), HttpError);
  assert.throws(() => validateEmails([]), HttpError);
});

test("validateDelayMinutes allows only whole minutes from 1 through 60", () => {
  assert.equal(validateDelayMinutes(1), 1);
  assert.equal(validateDelayMinutes(60), 60);
  assert.throws(() => validateDelayMinutes(0), HttpError);
  assert.throws(() => validateDelayMinutes(1.5), HttpError);
});

test("validateDecision only accepts supported approval decisions", () => {
  assert.equal(validateDecision("approved"), "approved");
  assert.equal(validateDecision("rejected"), "rejected");
  assert.throws(() => validateDecision("maybe"), HttpError);
});

test("validateOptionalBoolean defaults to false and rejects other input types", () => {
  assert.equal(validateOptionalBoolean(undefined, "flag"), false);
  assert.equal(validateOptionalBoolean(true, "flag"), true);
  assert.throws(() => validateOptionalBoolean("true", "flag"), HttpError);
});
