import "@testing-library/jest-dom/vitest";
import { beforeEach } from "vitest";
import { userEvent } from "vitest/browser";
import "./browser.css";

// The pointer stays wherever the last test left it, and the next test renders
// in the same place, so it can start out hovered. Which test runs before which
// changes from machine to machine, so park the pointer in the corner, clear of
// anything a test renders. (Playwright won't hover anything smaller than about
// 10px: the test page is scaled down to fit the window.)
beforeEach(async () => {
  const corner = document.createElement("div");
  corner.style.cssText =
    "position: fixed; right: 0; bottom: 0; width: 10px; height: 10px";
  document.body.append(corner);
  await userEvent.hover(corner);
  corner.remove();
});
