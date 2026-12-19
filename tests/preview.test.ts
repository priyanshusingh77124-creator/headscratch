import assert from "node:assert/strict";
import { test } from "node:test";
import { previewHref, whatsappDigits } from "../src/lib/preview.ts";

test("a preview link carries the business and city", () => {
  assert.equal(previewHref("https://ganna-dental.vercel.app", "Sharma Sweets", "Lucknow"), "https://ganna-dental.vercel.app/?for=Sharma+Sweets&city=Lucknow");
});

test("names with symbols are encoded", () => {
  assert.equal(previewHref("https://a.app", " Rao & Sons ", ""), "https://a.app/?for=Rao+%26+Sons");
});

test("no name means the plain demo", () => {
  assert.equal(previewHref("https://a.app", "  ", "Pune"), "https://a.app/");
});

test("the copy for freelance sites asks for the plain demo", () => {
  assert.equal(previewHref("https://a.app", "Asha", "", true), "https://a.app/?for=Asha&plain");
  assert.equal(previewHref("https://a.app", "", "", true), "https://a.app/?plain");
});

test("WhatsApp numbers get India's code when it is missing", () => {
  assert.equal(whatsappDigits("098765 43210"), "919876543210");
  assert.equal(whatsappDigits("+91 98765 43210"), "919876543210");
  assert.equal(whatsappDigits("+44 7700 900123"), "447700900123");
  assert.equal(whatsappDigits(""), "");
});
