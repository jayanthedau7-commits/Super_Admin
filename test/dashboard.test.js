// Smoke test: the prototype loads and every menu item opens its screen without a script error.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { JSDOM, VirtualConsole } from "jsdom";

const html = readFileSync(new URL("../super-admin-dashboard.html", import.meta.url), "utf8");

test("every menu item opens its screen without errors", () => {
  const errors = [];
  const virtualConsole = new VirtualConsole();
  virtualConsole.on("jsdomError", (e) => errors.push(e.cause?.stack ?? e.message));
  virtualConsole.on("error", (...args) => errors.push(args.join(" ")));

  const dom = new JSDOM(html, {
    runScripts: "dangerously",
    pretendToBeVisual: true,
    url: "http://localhost/",
    virtualConsole,
    beforeParse(window) {
      window.scrollTo = () => {}; // jsdom has no scrolling
    },
  });
  const { document } = dom.window;

  try {
    const ids = [...document.querySelectorAll("a.nav[data-go]")].map((a) => a.dataset.go);
    assert.ok(ids.length > 0, "no menu items found");
    for (const id of ids) {
      document.querySelector(`a.nav[data-go="${id}"]`).click();
      const shown = [...document.querySelectorAll(".view.show")].map((v) => v.id);
      assert.deepEqual(shown, [id], `menu item ${id} did not open its screen`);
    }
    assert.deepEqual(errors, []);
  } finally {
    dom.window.close();
  }
});
