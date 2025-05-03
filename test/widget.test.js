const test = require("node:test");
const assert = require("node:assert");
const { widgetHtml } = require("../server.js");

test("widget html carries the ref and the attribution", () => {
  const html = widgetHtml("face", "ABC123");
  assert.match(html, /data-ref="ABC123"/);
  assert.match(html, /Powered by <a href="https:\/\/www.faceseek.online\/face-search"/);
});

test("unknown widget is rejected", () => {
  assert.throws(() => widgetHtml("nope"));
});
