// Run with node --test tests/game.cjs. Requires playwright-core and Chrome.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require("playwright-core");

const url = pathToFileURL(path.resolve(__dirname, "../dist/index.html")).href;

async function play({ mode = "2d", touch = false, fallback = false }, run) {
  const browser = await chromium.launch({
    ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" }),
    headless: true,
    args: fallback ? ["--disable-webgl"] : ["--enable-unsafe-swiftshader"],
  });
  try {
    const page = await browser.newPage({
      viewport: touch ? { width: 390, height: 844 } : { width: 1152, height: 680 },
      hasTouch: touch,
      isMobile: touch,
      deviceScaleFactor: touch ? 2 : 1,
    });
    page.setDefaultTimeout(8000);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.stack || e.message));
    const press = (selector) => page.locator(selector)[touch ? "tap" : "click"]();
    const key = (k) => press('#overlay main [data-key="' + k + '"]');
    const action = async (label) => {
      await page.locator("#action").filter({ hasText: label }).waitFor();
      await press("#action");
    };
    const travel = async (k) => {
      await press("#map");
      await key(k);
      await page.locator("#overlay").waitFor({ state: "hidden" });
    };
    const save = (index = 1) =>
      page.evaluate((i) => JSON.parse(localStorage.getItem("yenikoy_save_" + i)), index);
    try {
      await page.goto(url + (fallback ? "" : "?mode=" + mode), { timeout: 45000 });
      await page.locator('body[data-mode="' + mode + '"] #play').waitFor({ timeout: 30000 });
      if (fallback)
        assert.equal(
          await page.evaluate(() => document.createElement("canvas").getContext("webgl2") === null),
          true,
        );
      await press("#play");
      await page.locator("#ui").waitFor();
      await page.waitForFunction(() => !!localStorage.getItem("yenikoy_save_1"));
      assert.equal((await save()).picked, 0);
      await action("Topla");
      assert.equal((await save()).mel, 1);
      assert.equal((await save()).picked, 1);
      await page.waitForFunction(() => document.querySelector("#nMel").textContent === "1");
      if (run) await run({ page, touch, press, key, action, travel, save });
      assert.deepEqual(errors, []);
    } catch (e) {
      console.error(
        "Oyun durumu",
        await page
          .locator("body")
          .innerText()
          .then((s) => s.slice(-650))
          .catch(() => ""),
      );
      if (errors.length) console.error(errors);
      throw e;
    }
  } finally {
    await browser.close();
  }
}

async function ride({ page, touch, action, travel, save }) {
  await travel(9);
  const before = await save();
  assert.equal(before.last.riding, true);
  const cdp = touch && (await page.context().newCDPSession(page));
  const send = (type, touchPoints) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints });
  if (touch) {
    const box = await page.locator("#joystick").boundingBox();
    assert.ok(box, "Dokunmatik yön kolu görünür olmalı");
    const x = box.x + box.width / 2,
      y = box.y + box.height / 2;
    await send("touchStart", [{ x, y }]);
    await send("touchMove", [{ x, y: y - box.height * 0.42 }]);
  } else {
    await page.keyboard.down("w");
  }
  try {
    await page.waitForFunction(() => parseInt(document.querySelector("#rideInfo").textContent) >= 14);
  } finally {
    if (touch) await send("touchEnd", []);
    else await page.keyboard.up("w");
  }
  await action("İn");
  const after = await save();
  assert.equal(after.last.riding, false);
  assert.ok(after.pedals > before.pedals + 1);
  assert.ok(Math.hypot(after.last.x - before.last.x, after.last.z - before.last.z) > 1);
}

async function fishing({ page, travel, action, key, save }) {
  await travel(12);
  await action("Olta at");
  await page.locator('#ui[data-bite="yes"]').waitFor({ timeout: 18000 });
  await action("Çek!");
  await key("ok");
  const bag = await save();
  assert.equal(bag.caught, 1);
  assert.equal(bag.fish, 1);
  assert.ok(bag.fishValue > 0 && Object.keys(bag.records).length === 1);
}

async function slots({ page, press, key, save }) {
  const home = async () => {
    await press("#settings");
    await key("home");
  };
  const open = async (n) => {
    await press("#files");
    await key(n);
    await page.locator("#ui").waitFor();
  };
  await home();
  const first = await save();
  await open(2);
  assert.equal((await save(2)).picked, 0);
  assert.equal((await save(2)).fish, 0);
  assert.equal((await save(2)).pedals, 0);
  await home();
  await page.evaluate(() => localStorage.setItem("yenikoy_save_3", "{broken"));
  await press("#files");
  await page.locator("#overlay main").filter({ hasText: "Kayıt okunamadı" }).waitFor();
  await key("r3");
  await key("cancel");
  assert.equal(await page.evaluate(() => localStorage.getItem("yenikoy_save_3")), "{broken");
  await key(1);
  await page.reload({ timeout: 30000 });
  await press("#play");
  await page.locator("#ui").waitFor();
  const result = await save();
  for (const k of ["mel", "picked", "caught", "fish", "money", "pedals", "score", "clean", "village"]) {
    assert.deepEqual(result[k], first[k], "Kayıt değişince " + k + " kayboldu");
  }
  assert.equal(await page.locator("#nMel").textContent(), String(first.mel));
}

async function neighborhood({ page, press, action, key, save, travel }) {
  await travel(5);
  await action("Şut çek");
  await page.waitForFunction(() => JSON.parse(localStorage.getItem("yenikoy_save_1")).score === 1);
  await travel(11);
  await action("Topla");
  assert.equal((await save()).clean, 1);

  await press("#map");
  await key("bus");
  await key("stop/0");
  await action("336K");
  await key(3);
  await page.locator("#rideInfo").filter({ hasText: "Yeniköy Sahil" }).waitFor();
  await action("Hızlı git");
  assert.ok((await save()).last.z < -200);

  // The hive was started earlier, so ordinary auto-save ticks show when it is ready.
  await travel(10);
  await page.waitForFunction(
    () => {
      const state = JSON.parse(localStorage.getItem("yenikoy_save_1"));
      return state.apiary > 0 && state.time >= state.apiary;
    },
    null,
    { timeout: 30000 },
  );
  await action("Kovan");
  await key("work");
  assert.equal((await save()).honey, 3);
  await press("#village");
  await key("visit");
  if (await page.locator('#overlay [data-key="wait"]').isVisible()) await key("wait");
  await action("Konuş");
  for (const pod of ["pod3", "pod0", "pod1", "pod2"]) await key(pod);
  await key("save");
  for (const choice of ["tea", "honey", "give"]) {
    await key("next");
    if (await page.locator('#overlay [data-key="wait"]').isVisible()) await key("wait");
    await action("Konuş");
    await key(choice);
  }
  await key("next");
  if (await page.locator('#overlay [data-key="wait"]').isVisible()) await key("wait");
  for (let i = 0; i < 3; i++) {
    await action("Konuş");
    await key("chair");
  }
  await key("close");
  const party = await save();
  assert.equal(party.village.stage, 5);
  assert.equal(party.village.seeds, true);
  assert.equal(party.honey, 2);
  assert.equal(party.fish, 0);
  assert.equal(party.fishValue, 0);

  await press("#village");
  await key("rest");
  await key("sleep");
  await press("#village");
  await key("visit");
  if (await page.locator('#overlay [data-key="wait"]').isVisible()) await key("wait");
  await action("Konuş");
  await key("give");
  assert.equal((await save()).village.orders, 1);
  assert.equal((await save()).honey, 1);
  assert.equal(await page.locator('#overlay [data-key="give"]').count(), 0);
  await press("#close");
}

for (const touch of [false, true]) {
  test("2D • " + (touch ? "dokunmatik" : "masaüstü"), () =>
    play({ touch }, async (game) => {
      if (!touch) {
        await game.travel(10);
        await game.action("Kovan");
        await game.key("work");
      }
      await ride(game);
      await fishing(game);
      if (!touch) await neighborhood(game);
      await slots(game);
    }),
  );
}
test("WebGL kapalıyken otomatik 2D ve hasat", () => play({ fallback: true }));
test("3D açılış ve hasat", () => play({ mode: "3d" }));

test("İki modda aynı kayıt ve aynı konum", () =>
  play({ mode: "2d" }, async ({ page, save, travel, press, key }) => {
    await travel(4);
    await page.keyboard.down("d");
    await page.waitForTimeout(450);
    await page.keyboard.up("d");
    await press("#settings");
    await key("save");
    const first = await save();
    assert.ok(first.last.x > 0.25);
    for (const mode of ["3d", "2d"]) {
      await press("#settings");
      await key("mode");
      await page.waitForSelector('body[data-mode="' + mode + '"] #intro:not([hidden])', { timeout: 30000 });
      await press("#play");
      const next = await save();
      assert.equal(next.picked, first.picked);
      assert.equal(next.last.x, first.last.x);
      assert.equal(next.last.z, first.last.z);
    }
  }));

test("Zorunlu 2D WebGL istemez, başarısız başlatmada yeni tuval kullanılır", async () => {
  const browser = await chromium.launch({
    ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" }),
    headless: true,
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const page = await browser.newPage();
    await page.addInitScript(() => {
      const context = HTMLCanvasElement.prototype.getContext;
      window.gpuCalls = 0;
      HTMLCanvasElement.prototype.getContext = function (type, ...args) {
        if (type.startsWith("webgl")) {
          window.gpuCalls++;
          context.call(this, type, ...args);
          throw Error("Test • WebGL başlatılamadı");
        }
        return context.call(this, type, ...args);
      };
    });
    for (const direct of [true, false]) {
      await page.goto(url + (direct ? "?mode=2d" : ""));
      await page.waitForSelector('body[data-mode="2d"] #play');
      assert.equal(await page.evaluate(() => window.gpuCalls), direct ? 0 : 1);
      await page.click("#play");
      await page.waitForSelector("#action");
      assert.ok(await page.evaluate(() => document.getElementById("view").getContext("2d") !== null));
    }
  } finally {
    await browser.close();
  }
});

for (const mode of ["2d", "3d"]) {
  test(mode + " • merkez turu, dört durak ve kaydedilen konumlar", () =>
    play({ mode, touch: mode === "2d" }, async ({ page, press, key, save }) => {
      const stops = [
        [-189.3, 723.8],
        [-161, 712],
        [-126.5, 673.2],
        [-129.1, 668.9],
      ];
      for (const [index, [x, z]] of stops.entries()) {
        await press("#map");
        await key("view/" + index);
        await page.locator("#overlay").waitFor({ state: "hidden" });
        const { last } = await save();
        assert.ok(Math.hypot(last.x - x, last.z - z) < 0.3, "Durak " + index);
        assert.equal(await page.locator("body").getAttribute("data-mode"), mode);
      }
    }),
  );
}
